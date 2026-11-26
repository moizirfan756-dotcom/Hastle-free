import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Security and parsing middlewares
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// In-memory rate limiter for contact form: max 10 submissions per IP per 15 minutes
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function contactRateLimiter(req: Request, res: Response, next: () => void) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 10;

  const current = rateLimitMap.get(ip);
  if (!current || now > current.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return next();
  }

  if (current.count >= maxRequests) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before submitting again.',
    });
  }

  current.count++;
  next();
}

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'Hastle Free Core API',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    clientSidePrivacy: true,
  });
});

// Contact endpoint with server-side validation and spam protection
app.post('/api/contact', contactRateLimiter, (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required.' });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'A valid email address is required.' });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters long.' });
    }

    // Sanitized structured record (no sensitive PII exposed in stdout)
    console.log(`[Contact Form Received] Subject: "${subject || 'General'}" | Timestamp: ${new Date().toISOString()}`);

    return res.status(200).json({
      success: true,
      message: 'Your message was successfully received and queued for review.',
    });
  } catch (err: any) {
    console.error('Contact endpoint error:', err);
    return res.status(500).json({ error: 'Internal server error processing contact message.' });
  }
});

// --- Tool Ratings API (/api/ratings/:slug) ---
interface StoredToolRatings {
  distribution: { 1: number; 2: number; 3: number; 4: number; 5: number };
  feedbackNotes?: Array<{ rating: number; comment: string; createdAt: string }>;
}

const RATINGS_DATA_DIR = path.resolve(__dirname, '.data');
const RATINGS_DATA_FILE = path.join(RATINGS_DATA_DIR, 'ratings.json');
const ratingsRateLimitMap = new Map<string, { count: number; resetTime: number }>();

function ratingsRateLimiter(req: Request, res: Response, next: () => void) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 60;

  const current = ratingsRateLimitMap.get(ip);
  if (!current || now > current.resetTime) {
    ratingsRateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return next();
  }

  if (current.count >= maxRequests) {
    return res.status(429).json({ error: 'Too many rating updates. Please try again later.' });
  }

  current.count++;
  next();
}

function loadRatingsStore(): Record<string, StoredToolRatings> {
  try {
    if (!fs.existsSync(RATINGS_DATA_FILE)) return {};
    const raw = fs.readFileSync(RATINGS_DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveRatingsStore(store: Record<string, StoredToolRatings>): void {
  try {
    if (!fs.existsSync(RATINGS_DATA_DIR)) {
      fs.mkdirSync(RATINGS_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(RATINGS_DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist ratings store:', err);
  }
}

const ratingsStore: Record<string, StoredToolRatings> = loadRatingsStore();

function formatRatingSummary(slug: string, record?: StoredToolRatings) {
  const dist = record?.distribution || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const totalRatings = dist[1] + dist[2] + dist[3] + dist[4] + dist[5];
  const weightedSum = dist[1] * 1 + dist[2] * 2 + dist[3] * 3 + dist[4] * 4 + dist[5] * 5;
  const averageRating = totalRatings === 0 ? 0 : Math.round((weightedSum / totalRatings) * 10) / 10;

  return {
    slug,
    averageRating,
    totalRatings,
    distribution: dist,
  };
}

function isValidToolSlug(slug: string): boolean {
  return /^[a-z0-9-]{2,64}$/.test(slug);
}

app.get('/api/ratings/:slug', (req: Request, res: Response) => {
  const slug = String(req.params.slug || '');
  if (!isValidToolSlug(slug)) {
    return res.status(400).json({ error: 'Invalid tool identifier.' });
  }
  return res.json(formatRatingSummary(slug, ratingsStore[slug]));
});

app.post('/api/ratings/:slug', ratingsRateLimiter, (req: Request, res: Response) => {
  const slug = String(req.params.slug || '');
  if (!isValidToolSlug(slug)) {
    return res.status(400).json({ error: 'Invalid tool identifier.' });
  }

  const { rating, previousRating, comment } = req.body ?? {};
  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be an integer between 1 and 5.' });
  }

  const validRating = rating as 1 | 2 | 3 | 4 | 5;
  if (!ratingsStore[slug]) {
    ratingsStore[slug] = {
      distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      feedbackNotes: [],
    };
  }

  const record = ratingsStore[slug];
  if (
    typeof previousRating === 'number' &&
    Number.isInteger(previousRating) &&
    previousRating >= 1 &&
    previousRating <= 5
  ) {
    const prevKey = previousRating as 1 | 2 | 3 | 4 | 5;
    if (record.distribution[prevKey] > 0) {
      record.distribution[prevKey] -= 1;
    }
  }

  record.distribution[validRating] += 1;

  if (typeof comment === 'string' && comment.trim().length > 0) {
    if (!record.feedbackNotes) record.feedbackNotes = [];
    record.feedbackNotes.unshift({
      rating: validRating,
      comment: comment.trim().slice(0, 300),
      createdAt: new Date().toISOString(),
    });
    if (record.feedbackNotes.length > 50) {
      record.feedbackNotes = record.feedbackNotes.slice(0, 50);
    }
  }

  saveRatingsStore(ratingsStore);
  return res.status(200).json(formatRatingSummary(slug, record));
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Hastle Free server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
