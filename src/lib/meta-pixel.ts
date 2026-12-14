// Meta Pixel oficial (fbevents.js), carregado apenas no navegador e uma única vez.
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __mfPixelInit?: string;
    __mfPixelSent?: Set<string>;
  }
}

export const CONSENT_KEY = "mf-cookie-consent";

/** Consentimento aplicável: concedido salvo recusa registrada pelo visitante. */
export function hasTrackingConsent(stored: string | null): boolean {
  return stored !== "denied";
}

/** Chave que impede o mesmo evento de disparar duas vezes na mesma página. */
export function pixelEventKey(event: string, path: string): string {
  return `${event}:${path}`;
}

function readConsent(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function initMetaPixel(pixelId: string | null): boolean {
  if (typeof window === "undefined" || !pixelId) return false;
  if (window.__mfPixelInit === pixelId) return true;
  if (!window.fbq) {
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function (...args: unknown[]) {
        n.callMethod ? n.callMethod(...args) : n.queue.push(args);
      });
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement;
      t.async = true;
      t.src = v;
      const s = b.getElementsByTagName(e)[0];
      s?.parentNode?.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
  }
  window.fbq!("consent", hasTrackingConsent(readConsent()) ? "grant" : "revoke");
  window.fbq!("init", pixelId);
  window.__mfPixelInit = pixelId;
  return true;
}

export function trackPixelOnce(pixelId: string | null, event: "PageView" | "ViewContent", path: string, params?: Record<string, string>) {
  if (!initMetaPixel(pixelId)) return;
  const sent = (window.__mfPixelSent ??= new Set());
  const key = pixelEventKey(event, path);
  if (sent.has(key)) return;
  sent.add(key);
  if (params) window.fbq!("track", event, params);
  else window.fbq!("track", event);
}

/** Atualiza o consentimento (para uso por um futuro aviso de cookies). */
export function setTrackingConsent(granted: boolean) {
  try {
    window.localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
  } catch {}
  window.fbq?.("consent", granted ? "grant" : "revoke");
}
