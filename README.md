# Hastle Free — Powerful Tools. Zero Hassle.

Hastle Free is a modern, fast, and privacy-conscious full-stack online utility platform. It gives students, freelancers, content creators, developers, and everyday internet users access to 16 production-quality tools spanning image manipulation, text formatting, and precision calculators with zero server file uploads, zero accounts, and zero paywalls.

---

## 🚀 Live Working Tools (16 Implemented)

### Image Tools (100% Client-Side Processing)
1. **Image Compressor** (`/tools/image-compressor`): Hardware-accelerated canvas compression with quality slider, output format conversion (JPG, PNG, WebP), real-time byte savings calculation, and interactive side-by-side / split-screen preview.
2. **Image Resizer** (`/tools/image-resizer`): Dimension scaling with aspect ratio lock, percentage presets (25%, 50%), and common dimensions (Full HD, HD, Square, Web).
3. **JPG to PNG Converter** (`/tools/jpg-to-png`): Transparent lossless PNG extraction via HTML5 canvas, accompanied by educational transparency on compression limits.
4. **WebP Converter** (`/tools/webp-converter`): Modern next-gen image conversion reducing file size by 30%+ without sacrificing visual fidelity.
5. **Image Cropper** (`/tools/image-cropper`): Interactive crop boundary with draggable frame, 1:1, 4:3, 16:9, 9:16, 3:2 presets, and live crop preview.
6. **Watermark Remover** (`/tools/watermark-remover`): Client-side boundary-aware inpainting using multi-pass Laplace diffusion, with undo/redo history stack, before/after compare slider, and transparent limitation notices.

### Text Tools
7. **Word Counter** (`/tools/word-counter`): Live word, character (with and without spaces), sentence, and paragraph counters, reading speed (@200 wpm), speaking duration (@130 wpm), and keyword density analysis.
8. **Character Counter** (`/tools/character-counter`): Character counter featuring live limit meters for X (280), Instagram (2,200), LinkedIn (3,000), Meta (63,206), SMS (160), and SEO tags.
9. **Case Converter** (`/tools/case-converter`): 1-click transformation between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, kebab-case, and PascalCase with instant copy tiles.
10. **Remove Extra Spaces** (`/tools/remove-extra-spaces`): Whitespace sanitizer that collapses multiple consecutive spaces, trims margin indents, strips blank lines, and normalizes tabs.
11. **Text Reverser** (`/tools/text-reverser`): Reverse character sequence, reverse word order, invert line sequences, and flip upside down into unicode glyphs with palindrome verification.

### Calculators
12. **Percentage Calculator** (`/tools/percentage-calculator`): Three calculation modes (X% of Y, X is what % of Y, Percentage Increase/Decrease) with division-by-zero protection and step-by-step math breakdowns.
13. **Discount Calculator** (`/tools/discount-calculator`): Original price, primary discount, secondary stacked coupon, and sales tax with currency formatting ($, €, £, ¥, ₹) and financial ledger breakdown.
14. **Age Calculator** (`/tools/age-calculator`): Exact chronological age in years, months, and days, total lifespan in days, hours, and minutes, day of the week born, and countdown to next birthday.
15. **Average Calculator** (`/tools/average-calculator`): Multi-number statistical analysis computing Arithmetic Mean, Median, Mode(s), Range, Sum, Count, and Sample Standard Deviation.
16. **Profit Margin Calculator** (`/tools/profit-margin-calculator`): Gross Profit, Margin (%), and Markup (%) calculator with reverse target pricing solver and detailed Margin vs. Markup educational comparison.

---

## 🔒 Privacy & Architecture

Hastle Free is architected around **Zero-Upload Privacy**:
- **HTML5 Canvas & Web APIs**: Images are read into client browser memory, manipulated directly, and converted into downloadable Blobs. No image is ever transmitted over the network or saved to remote disks.
- **Zero Account Obligation**: No logins, email collections, or passwords.
- **Zero Cost to Run**: Because processing is offloaded to client hardware, server bandwidth and operational compute overhead remain near zero.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons.
- **Backend**: Express on Node.js running Vite middlewares in dev mode, `/api/health`, and validated `/api/contact` with rate limiting and bot honeypot protection.
- **SEO**: XML sitemap (`/sitemap.xml`), `robots.txt`, dynamic `<title>` and OpenGraph tags, semantic HTML heading structures.
- **Testing**: Dedicated automated verification suite (`npm test`) validating 42 test assertions covering calculations, zero denominators, edge cases, and string transformations.

---

## 📦 Getting Started

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd hastle-free

# Install dependencies
npm install
```

### Development Server

```bash
# Start full-stack development server on port 3000
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Running Automated Tests

```bash
npm test
```

### Production Build

```bash
npm run build
npm start
```

---

## 📄 License & Fair Use

Built with clean, original algorithms and UI components. All utilities are free for personal, commercial, and educational use.
