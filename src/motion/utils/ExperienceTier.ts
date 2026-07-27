export type PerformanceTier = 'high' | 'medium' | 'low';

export function getExperienceTier(): PerformanceTier {
  if (typeof window === 'undefined') return 'high';

  // 1. Reduced Motion Accessibility Check
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return 'low';

  // 2. Mobile / Tablet Viewport Check
  const isMobileOrTablet = window.innerWidth < 1024;
  if (isMobileOrTablet) return 'medium';

  // 3. Hardware Concurrency (CPU Cores) Check
  const cores = window.navigator.hardwareConcurrency || 4;
  if (cores < 4) return 'low';

  // 4. Device Memory (RAM) Check if API available
  const memory = (window.navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
  if (memory < 4) return 'low';

  return 'high';
}
