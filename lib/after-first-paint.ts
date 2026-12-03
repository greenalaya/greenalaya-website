/**
 * Runs `callback` once the page has loaded and the browser has a quiet moment, so decorative
 * work (an animation loop, say) doesn't compete with the first paint. Returns a function that
 * cancels it, for an effect's cleanup.
 */
export function afterFirstPaint(callback: () => void): () => void {
  let idle = 0;
  let timer = 0;
  const schedule = () => {
    if ("requestIdleCallback" in window) {
      idle = window.requestIdleCallback(callback, { timeout: 500 });
    } else {
      timer = globalThis.setTimeout(callback, 50) as unknown as number;
    }
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (idle) window.cancelIdleCallback(idle);
    if (timer) globalThis.clearTimeout(timer);
  };
}
