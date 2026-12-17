// Shuffle once, then advance through the whole pool before starting it again.
export function shufflePhotos(photos, random = Math.random) {
  const shuffled = [...photos];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function photosForCycle(photos, cycle, count = 3) {
  if (!photos.length) return [];
  const length = Math.min(count, photos.length);
  const start = (cycle * count) % photos.length;
  return Array.from({ length }, (_, i) => photos[(start + i) % photos.length]);
}
