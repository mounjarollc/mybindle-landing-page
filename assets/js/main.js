const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from("[data-animate='down']", {
    y: -24,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });

  gsap.from(".hero [data-animate='up']", {
    y: 44,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
  });

  gsap.from(".hero-media", {
    scale: 0.88,
    y: 36,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "back.out(1.4)",
  });

  gsap.to(".hero-media img", {
    y: -18,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.utils.toArray("[data-animate]:not(.hero [data-animate]):not([data-animate='down'])").forEach((el) => {
    const direction = el.dataset.animate;
    const fromVars = {
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 84%",
        toggleActions: "play none none reverse",
      },
    };

    if (direction === "left") {
      fromVars.x = -56;
    } else if (direction === "right") {
      fromVars.x = 56;
    } else if (direction === "zoom") {
      fromVars.scale = 0.9;
    } else {
      fromVars.y = 42;
    }

    gsap.from(el, fromVars);
  });

  document.querySelectorAll(".magnetic, .feature-card, .step-card, .testimonial-card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(el, {
        y: -6,
        scale: 1.015,
        duration: 0.24,
        ease: "power2.out",
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        y: 0,
        scale: 1,
        duration: 0.24,
        ease: "power2.out",
      });
    });
  });
}
