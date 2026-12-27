/* Counting clicks. Nothing is sent before the visitor agrees (see Consent). */

type Gtag = (cmd: "event", name: string, data?: Record<string, string | number>) => void;

export function track(name: string, data?: Record<string, string | number>) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, data);
}
