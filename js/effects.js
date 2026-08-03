/**
 * NEXA — Effects module
 * Particles, custom cursor, mouse light, magnetic buttons, tilt cards, parallax
 */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Particles ---------- */
export function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas || prefersReducedMotion()) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let raf = null;
  let w = 0;
  let h = 0;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };

  const create = () => {
    const count = Math.min(70, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.45 + 0.15,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(147, 197, 253, ${p.a})`;
      ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.12 * (1 - dist / 110)})`;
          ctx.stroke();
        }
      }
    }

    raf = requestAnimationFrame(draw);
  };

  resize();
  create();
  draw();

  window.addEventListener(
    "resize",
    () => {
      resize();
      create();
    },
    { passive: true }
  );

  return () => {
    if (raf) cancelAnimationFrame(raf);
  };
}

/* ---------- Custom cursor + mouse light ---------- */
export function initCursor() {
  if (!isFinePointer() || prefersReducedMotion()) return;

  document.body.classList.add("has-custom-cursor");

  const cursor = document.querySelector(".cursor");
  const ring = document.querySelector(".cursor__ring");
  const dot = document.querySelector(".cursor__dot");
  const light = document.querySelector(".mouse-light");
  if (!cursor || !ring || !dot) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  const onMove = (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (light) {
      light.style.left = `${mx}px`;
      light.style.top = `${my}px`;
      light.classList.add("is-active");
    }
  };

  document.addEventListener("mousemove", onMove, { passive: true });

  const tick = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(tick);
  };
  tick();

  const hoverables = "a, button, .card, .tilt-card, .btn, .chat-fab";
  document.addEventListener(
    "mouseover",
    (e) => {
      if (e.target.closest(hoverables)) cursor.classList.add("is-hover");
    },
    true
  );
  document.addEventListener(
    "mouseout",
    (e) => {
      if (e.target.closest(hoverables)) cursor.classList.remove("is-hover");
    },
    true
  );
}

/* ---------- Magnetic buttons ---------- */
export function initMagnetic() {
  if (!isFinePointer() || prefersReducedMotion()) return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    const strength = el.classList.contains("btn--xl") ? 28 : 18;

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0, 0)";
    });
  });
}

/* ---------- 3D tilt cards ---------- */
export function initTilt() {
  if (!isFinePointer() || prefersReducedMotion()) return;

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotX = (0.5 - y) * 10;
      const rotY = (x - 0.5) * 12;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------- Hero parallax on mouse ---------- */
export function initParallax() {
  if (!isFinePointer() || prefersReducedMotion()) return;

  const mockup = document.getElementById("hotelMockup");
  if (!mockup) return;

  const visual = mockup.closest(".hero__visual");
  if (!visual) return;

  visual.addEventListener("mousemove", (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mockup.style.transform = `rotateY(${-8 + x * 8}deg) rotateX(${4 - y * 6}deg) translateZ(0)`;
  });

  visual.addEventListener("mouseleave", () => {
    mockup.style.transform = "";
  });
}

/* ---------- Mobile nav ---------- */
export function initNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
      document.body.style.overflow = open ? "" : "hidden";
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }
}
