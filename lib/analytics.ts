export function trackEvent(eventName: string, properties?: Record<string, string | number>) {
  if (typeof window === 'undefined') return;
  console.debug('[analytics]', eventName, properties);
}
