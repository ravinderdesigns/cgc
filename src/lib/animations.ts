"use client";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Lightweight IntersectionObserver fallback for mobile (< 768px) to keep TBT low
 * while preserving subtle reveal motion and full WCAG AA contrast.
 */
function initMobileObserver(root: HTMLElement): () => void {
  const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-counter]"));
  if (!counters.length || !("IntersectionObserver" in window)) return () => {};

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = Number(el.dataset.counter ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        el.textContent = `${prefix}${target.toLocaleString("en-IN")}${suffix}`;
        io.unobserve(el);
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/**
 * Reusable GSAP ScrollTrigger choreography helper (loaded dynamically post-idle).
 * Reads layout bounds in one batch before writing animations (zero forced reflows)
 * and never lowers element opacity into contrast-failing ranges.
 */
export async function initScrollChoreography(root: HTMLElement | null): Promise<() => void> {
  if (!root || prefersReducedMotion()) {
    return () => {};
  }

  if (window.innerWidth < 768) {
    return initMobileObserver(root);
  }

  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const vh = window.innerHeight;
  const isBelowFold = (el: Element) => el.getBoundingClientRect().top > vh * 0.96;

  // Batch DOM reads first to eliminate forced synchronous reflows
  const fadeEls = Array.from(root.querySelectorAll<HTMLElement>('[data-animate="fade-up"]')).filter(
    isBelowFold
  );
  const groupEls = Array.from(root.querySelectorAll<HTMLElement>("[data-animate-group]")).filter(
    isBelowFold
  );
  const maskEls = Array.from(
    root.querySelectorAll<HTMLElement>('[data-animate="mask-reveal"]')
  ).filter(isBelowFold);
  const parallaxEls = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
  const counterEls = Array.from(root.querySelectorAll<HTMLElement>("[data-counter]"));
  const drawGroups = Array.from(root.querySelectorAll<SVGGElement>("[data-draw-group]"));
  const observers: IntersectionObserver[] = [];

  const ctx = gsap.context(() => {
    fadeEls.forEach((el) => {
      const delay = Number(el.dataset.delay ?? 0);
      gsap.fromTo(
        el,
        { y: 22 },
        {
          y: 0,
          duration: 0.6,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    groupEls.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>("[data-animate-item]");
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 18 },
        {
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 94%",
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    maskEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, scale: 0.985 },
        {
          y: 0,
          scale: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    parallaxEls.forEach((el) => {
      const speed = Number(el.dataset.parallax ?? 28);
      gsap.fromTo(
        el,
        { y: -speed / 2 },
        {
          y: speed / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    counterEls.forEach((el) => {
      const target = Number(el.dataset.counter ?? 0);
      const prefix = el.dataset.prefix ?? "";
      const suffix = el.dataset.suffix ?? "";
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 94%",
          once: true,
          fastScrollEnd: true,
        },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
        },
      });
    });

    // Draw all SVG paths inside a group together once the group is visible
    drawGroups.forEach((group) => {
      const paths = Array.from(group.querySelectorAll<SVGGeometryElement>("path"));
      if (!paths.length) return;

      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          paths.forEach((path, idx) => {
            const length = typeof path.getTotalLength === "function" ? path.getTotalLength() : 600;
            gsap.fromTo(
              path,
              { strokeDasharray: length, strokeDashoffset: length },
              {
                strokeDashoffset: 0,
                duration: 0.9,
                delay: idx * 0.08,
                ease: "power2.out",
                clearProps: "strokeDasharray,strokeDashoffset",
              }
            );
          });
        },
        { threshold: 0.15 }
      );
      io.observe(group);
      observers.push(io);
    });
  }, root);

  return () => {
    observers.forEach((io) => io.disconnect());
    ctx.revert();
  };
}
