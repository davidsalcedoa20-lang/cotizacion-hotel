/**
 * NEXA — Animations module
 * GSAP + ScrollTrigger: hero, reveals, timeline, counters
 */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function formatCOP(n) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function splitWords(el) {
  const text = el.textContent.trim();
  const nodes = [];
  el.innerHTML = "";

  text.split(/(\s+)/).forEach((token) => {
    if (/^\s+$/.test(token)) {
      el.appendChild(document.createTextNode(token));
      return;
    }
    const wrap = document.createElement("span");
    wrap.className = "word";
    const inner = document.createElement("span");
    inner.textContent = token;
    wrap.appendChild(inner);
    el.appendChild(wrap);
    nodes.push(inner);
  });

  return nodes;
}

export function initAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP or ScrollTrigger not loaded");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (prefersReducedMotion()) {
    document.querySelectorAll("[data-animate], [data-split]").forEach((el) => {
      el.style.opacity = "1";
    });
    document.querySelectorAll(".counter").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      el.textContent = formatCOP(target);
    });
    return;
  }

  /* Hero title word reveal */
  document.querySelectorAll("[data-split]").forEach((el) => {
    const words = splitWords(el);
    gsap.set(words, { yPercent: 110, opacity: 0 });
    gsap.to(words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.06,
      ease: "power3.out",
      delay: 0.25,
    });
  });

  /* Hero fade / scale entrance */
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

  heroTl
    .from(".badge", { opacity: 0, y: 16, duration: 0.6 }, 0)
    .from(".hero__desc", { opacity: 0, y: 24, duration: 0.7 }, 0.45)
    .from(".hero__price", { opacity: 0, y: 24, duration: 0.7 }, 0.55)
    .from(".hero__features", { opacity: 0, y: 20, duration: 0.6 }, 0.65)
    .from(".hero__cta", { opacity: 0, y: 20, duration: 0.6 }, 0.75)
    .from(
      ".hero__visual",
      { opacity: 0, scale: 0.88, y: 40, duration: 1.1, ease: "power2.out" },
      0.35
    );

  /* Price counter */
  document.querySelectorAll(".hero__price .counter").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      delay: 0.8,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = formatCOP(obj.val);
      },
    });
  });

  /* Generic section reveals */
  gsap.utils.toArray("[data-animate='fade-up']").forEach((el) => {
    if (el.closest(".hero")) return;
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 40,
      duration: 0.85,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray("[data-animate='fade-right']").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      x: -50,
      duration: 1,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray("[data-animate='fade-left']").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      x: 50,
      duration: 1,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray("[data-animate='scale-in']").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      scale: 0.94,
      y: 30,
      duration: 1,
      ease: "power3.out",
    });
  });

  /* Feature cards staggered alternating */
  const cards = gsap.utils.toArray("[data-animate='card']");
  if (cards.length) {
    gsap.from(cards, {
      scrollTrigger: {
        trigger: ".incluye__grid",
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 50,
      scale: 0.96,
      duration: 0.7,
      stagger: {
        each: 0.08,
        from: "start",
      },
      ease: "power3.out",
    });
  }

  /* Timeline line + steps */
  const timeline = document.querySelector("[data-animate='timeline']");
  if (timeline) {
    const progress = timeline.querySelector(".timeline__progress");
    const steps = timeline.querySelectorAll(".timeline__step");

    if (progress) {
      gsap.to(progress, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 70%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
    }

    gsap.from(steps, {
      scrollTrigger: {
        trigger: timeline,
        start: "top 75%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 30,
      duration: 0.65,
      stagger: 0.12,
      ease: "power3.out",
    });
  }

  /* Checklist stagger */
  gsap.utils.toArray(".checklist").forEach((list) => {
    const items = list.querySelectorAll("li");
    gsap.from(items, {
      scrollTrigger: {
        trigger: list,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      x: 20,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out",
    });
  });

  /* Icon subtle motion on cards in view */
  gsap.utils.toArray(".card__icon").forEach((icon) => {
    gsap.to(icon, {
      y: -3,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      scrollTrigger: {
        trigger: icon,
        start: "top 90%",
        toggleActions: "play pause resume pause",
      },
    });
  });

  /* Refresh ScrollTrigger after fonts/layout */
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
