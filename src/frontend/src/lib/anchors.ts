/**
 * Generates a deterministic, URL-safe anchor ID from a heading text.
 * Handles collisions by appending a numeric suffix.
 */

const usedAnchors = new Set<string>();

export function generateAnchorId(text: string): string {
  // Normalize and slugify the text
  let slug = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

  // Ensure it's not empty
  if (!slug) {
    slug = 'section';
  }

  // Handle collisions
  let finalSlug = slug;
  let counter = 1;
  while (usedAnchors.has(finalSlug)) {
    finalSlug = `${slug}-${counter}`;
    counter++;
  }

  usedAnchors.add(finalSlug);
  return finalSlug;
}

export function resetAnchors(): void {
  usedAnchors.clear();
}
