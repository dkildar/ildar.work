const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initPortraitGlitch() {
  const root = document.querySelector<HTMLElement>("[data-portrait-glitch]");
  if (!root || reduce) return;

  const BURST_MS = 820;
  const INTERVAL_MS = 7_000;
  const INTRO_BEAT_MS = 140;
  const FALLBACK_MS = 2_000;
  let busy = false;
  let started = false;

  const trigger = () => {
    if (busy || document.hidden) return;
    busy = true;
    root.classList.add("is-glitching");
    window.setTimeout(() => {
      root.classList.remove("is-glitching");
      busy = false;
    }, BURST_MS);
  };

  const start = () => {
    if (started) return;
    started = true;
    window.setTimeout(() => {
      trigger();
      window.setInterval(trigger, INTERVAL_MS);
    }, INTRO_BEAT_MS);
  };

  const host = root.closest<HTMLElement>(".reveal-rise") ?? root;

  if (host.classList.contains("is-in")) {
    const onEnd = (event: TransitionEvent) => {
      if (event.target !== host) return;
      if (event.propertyName !== "opacity" && event.propertyName !== "transform") return;
      host.removeEventListener("transitionend", onEnd);
      start();
    };
    host.addEventListener("transitionend", onEnd);
    window.setTimeout(() => {
      host.removeEventListener("transitionend", onEnd);
      start();
    }, FALLBACK_MS);
    return;
  }

  const io = new MutationObserver(() => {
    if (!host.classList.contains("is-in")) return;
    io.disconnect();
    const onEnd = (event: TransitionEvent) => {
      if (event.target !== host) return;
      if (event.propertyName !== "opacity" && event.propertyName !== "transform") return;
      host.removeEventListener("transitionend", onEnd);
      start();
    };
    host.addEventListener("transitionend", onEnd);
    window.setTimeout(() => {
      host.removeEventListener("transitionend", onEnd);
      start();
    }, FALLBACK_MS);
  });

  io.observe(host, { attributes: true, attributeFilter: ["class"] });
}

initPortraitGlitch();
