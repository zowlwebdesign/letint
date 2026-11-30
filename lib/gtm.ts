declare global {
  interface Window {
    dataLayer?: Object[];
  }
}

export function pushGTMEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...params,
  });
}
