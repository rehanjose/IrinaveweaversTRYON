/**
 * Fast Client-Side Studio Background Remover for Handloom Product Photos
 * Strips pure/light studio backgrounds via border flood-fill + anti-aliased edge feathering
 * and trims transparent margins so AR landmark mapping is exact.
 */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function trimTransparentBounds(dataUrl) {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);

  const { data, width, height } = ctx.getImageData(0, 0, widthOr(canvas), heightOr(canvas));

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        found = true;
      }
    }
  }

  if (!found || maxX <= minX || maxY <= minY) return dataUrl;

  const pad = 4;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = cropW;
  outCanvas.height = cropH;
  const outCtx = outCanvas.getContext('2d');
  outCtx.drawImage(canvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

  return outCanvas.toDataURL('image/png');
}

function widthOr(c) {
  return c.width;
}
function heightOr(c) {
  return c.height;
}

/**
 * Strips light/plain background starting strictly from the outer borders (BFS flood-fill)
 * so ivory/off-white Kerala Kasavu cotton INSIDE the garment stays 100% solid and untouched!
 */
export async function instantLightBgCutout(imageSrc) {
  const img = await loadImage(imageSrc);

  const maxDim = 1200;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // If image already has substantial transparency, just trim it
  let transparentBorder = 0;
  for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 20))) {
    if (data[x * 4 + 3] < 20) transparentBorder++;
  }
  if (transparentBorder > 10) {
    return trimTransparentBounds(canvas.toDataURL('image/png'));
  }

  // Sample average border background color
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  const step = Math.max(1, Math.floor(Math.min(w, h) / 40));
  for (let x = 0; x < w; x += step) {
    for (const y of [1, h - 2]) {
      const idx = (y * w + x) * 4;
      rSum += data[idx];
      gSum += data[idx + 1];
      bSum += data[idx + 2];
      count++;
    }
  }
  for (let y = 0; y < h; y += step) {
    for (const x of [1, w - 2]) {
      const idx = (y * w + x) * 4;
      rSum += data[idx];
      gSum += data[idx + 1];
      bSum += data[idx + 2];
      count++;
    }
  }

  const bgR = rSum / Math.max(1, count);
  const bgG = gSum / Math.max(1, count);
  const bgB = bSum / Math.max(1, count);

  // Tight threshold so off-white ivory Kasavu cotton (#F4ECE0) is preserved while pure #FFFFFF studio BG is removed!
  const isNearWhiteBg = bgR > 240 && bgG > 240 && bgB > 240;
  const tolHard = isNearWhiteBg ? 22 : 34;
  const tolSoft = isNearWhiteBg ? 38 : 54;

  const visited = new Uint8Array(w * h);
  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const colorDist = (idx) => {
    const dr = data[idx] - bgR;
    const dg = data[idx + 1] - bgG;
    const db = data[idx + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const enqueue = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    visited[p] = 1;
    if (colorDist(p * 4) <= tolHard) {
      isBg[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // Apply transparency + 1-ring soft anti-aliased feather along garment boundary
  for (let p = 0; p < w * h; p++) {
    if (isBg[p]) {
      data[p * 4 + 3] = 0;
    }
  }

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (isBg[p]) continue;
      if (isBg[p - 1] || isBg[p + 1] || isBg[p - w] || isBg[p + w]) {
        const d = colorDist(p * 4);
        if (d < tolSoft) {
          const t = Math.max(0, Math.min(1, (d - tolHard * 0.65) / (tolSoft - tolHard * 0.65)));
          data[p * 4 + 3] = Math.round(t * 255);
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return trimTransparentBounds(canvas.toDataURL('image/png'));
}

export async function applyFabricTintFilter(transparentPngUrl, filterStr) {
  if (!filterStr) return transparentPngUrl;
  const img = await loadImage(transparentPngUrl);
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.filter = filterStr;
  ctx.drawImage(img, 0, 0);
  return c.toDataURL('image/png');
}
