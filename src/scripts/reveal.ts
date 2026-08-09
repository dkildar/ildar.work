const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function activate(el: Element) {
  el.classList.add("is-in");

  const children = el.querySelectorAll<HTMLElement>(
    ":scope > .stagger-child, :scope .stagger-child[data-stagger]",
  );
  children.forEach((child, i) => {
    const custom = child.dataset.delay;
    const delay = custom ? Number(custom) : 80 + i * 70;
    child.style.transitionDelay = `${delay}ms`;
    requestAnimationFrame(() => child.classList.add("is-in"));
  });
}

function initReveals() {
  const nodes = document.querySelectorAll<HTMLElement>(
    ".reveal, .reveal-clip, .reveal-rise, .reveal-ghost, .reveal-line, .line-mask, .nav-enter, .reveal-group",
  );

  if (reduce) {
    nodes.forEach((node) => activate(node));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        activate(entry.target);
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );

  nodes.forEach((node) => {
    if (node.hasAttribute("data-hero")) return;
    io.observe(node);
  });

  // Choreographed hero boot
  requestAnimationFrame(() => {
    document.querySelectorAll<HTMLElement>("[data-hero]").forEach((node) => activate(node));
  });
}

initReveals();
