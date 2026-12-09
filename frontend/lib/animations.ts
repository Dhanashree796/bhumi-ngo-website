import { gsap } from "./gsap";
import { prefersReducedMotion } from "./gsap";

export const EASE = {
  out: "power2.out",
  outStrong: "power3.out",
  inOut: "sine.inOut",
} as const;

export function revealUp(targets: gsap.TweenTarget, trigger?: Element | null, delay = 0) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: EASE.out,
      delay,
      scrollTrigger: trigger
        ? { trigger, start: "top 85%", toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function revealLeft(targets: gsap.TweenTarget, trigger?: Element | null, delay = 0) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, x: 0 });
    return;
  }
  gsap.fromTo(
    targets,
    { opacity: 0, x: -50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.9,
      ease: EASE.out,
      delay,
      scrollTrigger: trigger
        ? { trigger, start: "top 85%", toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function revealRight(targets: gsap.TweenTarget, trigger?: Element | null, delay = 0) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, x: 0 });
    return;
  }
  gsap.fromTo(
    targets,
    { opacity: 0, x: 50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.9,
      ease: EASE.out,
      delay,
      scrollTrigger: trigger
        ? { trigger, start: "top 85%", toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function staggerCards(targets: gsap.TweenTarget, trigger?: Element | null, stagger = 0.12) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    targets,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE.out,
      stagger,
      scrollTrigger: trigger
        ? { trigger, start: "top 85%", toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function clipReveal(targets: gsap.TweenTarget, trigger?: Element | null, delay = 0) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { clipPath: "inset(0% 0% 0% 0%)" });
    return;
  }
  gsap.fromTo(
    targets,
    { clipPath: "inset(0% 100% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.1,
      ease: EASE.outStrong,
      delay,
      scrollTrigger: trigger
        ? { trigger, start: "top 85%", toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function countUp(target: HTMLElement | null, end: number, duration = 1.6) {
  if (!target) return;
  if (prefersReducedMotion()) {
    target.textContent = String(end);
    return;
  }
  const obj = { val: 0 };
  gsap.to(obj, {
    val: end,
    duration,
    ease: EASE.out,
    onUpdate: () => {
      target.textContent = Math.round(obj.val).toLocaleString();
    },
  });
}
