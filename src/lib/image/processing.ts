export interface ImageMeta {
  file: File;
  name: string;
  size: number;
  width: number;
  height: number;
  aspectRatio: number;
  dataUrl: string;
}

export function loadImageFromFile(file: File): Promise<ImageMeta> {
  return new Promise((resolve, reject) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selected file is not an image.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        resolve({
          file,
          name: file.name,
          size: file.size,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          aspectRatio: (img.naturalWidth || img.width) / (img.naturalHeight || img.height),
          dataUrl,
        });
      };
      img.onerror = () => reject(new Error('Failed to decode image data.'));
      img.src = dataUrl;
    };
    reader.onerror = () => reject(new Error('Failed to read file from disk.'));
    reader.readAsDataURL(file);
  });
}

export function createBlobFromCanvas(
  canvas: HTMLCanvasElement,
  format: 'image/jpeg' | 'image/png' | 'image/webp',
  quality: number = 0.85
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to generate image blob from canvas.'));
        }
      },
      format,
      format === 'image/png' ? undefined : quality
    );
  });
}

export interface CompressResult {
  blob: Blob;
  dataUrl: string;
  size: number;
  width: number;
  height: number;
  savingsPercentage: number;
}

export async function compressImage(
  meta: ImageMeta,
  qualityPercent: number,
  outputMime: 'image/jpeg' | 'image/png' | 'image/webp'
): Promise<CompressResult> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load image for compression.'));
    img.src = meta.dataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = meta.width;
  canvas.height = meta.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not obtain canvas 2D rendering context.');

  // Fill with white background if converting to JPEG to prevent black transparent areas
  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(img, 0, 0, meta.width, meta.height);

  const quality = Math.max(0.01, Math.min(1, qualityPercent / 100));
  const blob = await createBlobFromCanvas(canvas, outputMime, quality);
  const dataUrl = URL.createObjectURL(blob);
  const size = blob.size;
  const savings = meta.size > 0 ? ((meta.size - size) / meta.size) * 100 : 0;

  return {
    blob,
    dataUrl,
    size,
    width: meta.width,
    height: meta.height,
    savingsPercentage: Number(savings.toFixed(1)),
  };
}

export interface ResizeResult {
  blob: Blob;
  dataUrl: string;
  size: number;
  width: number;
  height: number;
}

export async function resizeImage(
  meta: ImageMeta,
  targetWidth: number,
  targetHeight: number,
  outputMime: 'image/jpeg' | 'image/png' | 'image/webp',
  qualityPercent: number = 90
): Promise<ResizeResult> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load image for resizing.'));
    img.src = meta.dataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(targetWidth));
  canvas.height = Math.max(1, Math.round(targetHeight));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not obtain 2D rendering context.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const quality = Math.max(0.01, Math.min(1, qualityPercent / 100));
  const blob = await createBlobFromCanvas(canvas, outputMime, quality);
  const dataUrl = URL.createObjectURL(blob);

  return {
    blob,
    dataUrl,
    size: blob.size,
    width: canvas.width,
    height: canvas.height,
  };
}

export async function cropImage(
  meta: ImageMeta,
  cropArea: { x: number; y: number; width: number; height: number },
  outputMime: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/png',
  qualityPercent: number = 92
): Promise<ResizeResult> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load image for cropping.'));
    img.src = meta.dataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(cropArea.width));
  canvas.height = Math.max(1, Math.round(cropArea.height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(
    img,
    cropArea.x,
    cropArea.y,
    cropArea.width,
    cropArea.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const quality = Math.max(0.01, Math.min(1, qualityPercent / 100));
  const blob = await createBlobFromCanvas(canvas, outputMime, quality);
  const dataUrl = URL.createObjectURL(blob);

  return {
    blob,
    dataUrl,
    size: blob.size,
    width: canvas.width,
    height: canvas.height,
  };
}

/**
 * Client-Side Boundary-Aware Inpainting Algorithm
 * Removes selected watermarks/blemishes by sampling outer boundary pixels
 * and diffusing surrounding textures into the masked rectangle.
 */
export function inpaintRegion(
  canvas: HTMLCanvasElement,
  region: { x: number; y: number; width: number; height: number }
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rx = Math.max(0, Math.floor(region.x));
  const ry = Math.max(0, Math.floor(region.y));
  const rw = Math.min(canvas.width - rx, Math.ceil(region.width));
  const rh = Math.min(canvas.height - ry, Math.ceil(region.height));

  if (rw <= 0 || rh <= 0) return;

  // We sample a boundary halo ring of 6 pixels around the region to collect boundary colors
  const halo = 6;
  const sx = Math.max(0, rx - halo);
  const sy = Math.max(0, ry - halo);
  const sw = Math.min(canvas.width - sx, rw + halo * 2);
  const sh = Math.min(canvas.height - sy, rh + halo * 2);

  const imageData = ctx.getImageData(sx, sy, sw, sh);
  const data = imageData.data;

  // Map local coords within the sampled halo block
  const localRx = rx - sx;
  const localRy = ry - sy;
  const localRw = rw;
  const localRh = rh;

  // Identify boundary border pixels around the hole
  const boundaryPixels: { x: number; y: number; r: number; g: number; b: number; a: number }[] = [];

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const isInsideHole = x >= localRx && x < localRx + localRw && y >= localRy && y < localRy + localRh;
      if (!isInsideHole) {
        // Is this pixel adjacent to the hole?
        const nearX = x >= localRx - 2 && x <= localRx + localRw + 1;
        const nearY = y >= localRy - 2 && y <= localRy + localRh + 1;
        if (nearX && nearY) {
          const idx = (y * sw + x) * 4;
          boundaryPixels.push({
            x,
            y,
            r: data[idx],
            g: data[idx + 1],
            b: data[idx + 2],
            a: data[idx + 3],
          });
        }
      }
    }
  }

  if (boundaryPixels.length === 0) return;

  // Step 1: Bilinear inverse-distance interpolation for initial hole values
  for (let y = localRy; y < localRy + localRh; y++) {
    for (let x = localRx; x < localRx + localRw; x++) {
      let weightSum = 0;
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let aSum = 0;

      // Sample closest boundary anchors
      for (let i = 0; i < boundaryPixels.length; i += 2) {
        const bp = boundaryPixels[i];
        const dx = x - bp.x;
        const dy = y - bp.y;
        const distSq = dx * dx + dy * dy;
        const weight = 1 / Math.max(0.1, Math.pow(distSq, 1.2));

        weightSum += weight;
        rSum += bp.r * weight;
        gSum += bp.g * weight;
        bSum += bp.b * weight;
        aSum += bp.a * weight;
      }

      const idx = (y * sw + x) * 4;
      if (weightSum > 0) {
        data[idx] = Math.round(rSum / weightSum);
        data[idx + 1] = Math.round(gSum / weightSum);
        data[idx + 2] = Math.round(bSum / weightSum);
        data[idx + 3] = Math.round(aSum / weightSum);
      }
    }
  }

  // Step 2: Multi-pass Laplace diffusion iterations to smooth gradients and blend boundaries
  const iterations = 5;
  for (let iter = 0; iter < iterations; iter++) {
    for (let y = localRy; y < localRy + localRh; y++) {
      for (let x = localRx; x < localRx + localRw; x++) {
        const idx = (y * sw + x) * 4;
        const up = ((y - 1) * sw + x) * 4;
        const down = ((y + 1) * sw + x) * 4;
        const left = (y * sw + (x - 1)) * 4;
        const right = (y * sw + (x + 1)) * 4;

        data[idx] = Math.round((data[up] + data[down] + data[left] + data[right]) / 4);
        data[idx + 1] = Math.round((data[up + 1] + data[down + 1] + data[left + 1] + data[right + 1]) / 4);
        data[idx + 2] = Math.round((data[up + 2] + data[down + 2] + data[left + 2] + data[right + 2]) / 4);
      }
    }
  }

  ctx.putImageData(imageData, sx, sy);
}
