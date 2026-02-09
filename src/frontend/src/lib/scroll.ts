/**
 * Smooth scrolling utilities with reduced-motion support
 */

export function scrollToAnchor(anchorId: string): void {
  if (!anchorId) return;

  const element = document.getElementById(anchorId);
  if (!element) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Calculate offset for fixed navbar
  const navbarHeight = 80;
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  const offsetPosition = elementPosition - navbarHeight;

  window.scrollTo({
    top: offsetPosition,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

export function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, anchorId: string): void {
  e.preventDefault();
  scrollToAnchor(anchorId);
  
  // Update URL without triggering navigation
  if (window.history.pushState) {
    window.history.pushState(null, '', `#${anchorId}`);
  }
}
