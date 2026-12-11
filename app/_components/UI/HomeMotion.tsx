"use client";

import { useEffect } from "react";

export default function HomeMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const revealed = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      const groupCounts = new Map<Element, number>();
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        revealed.add(target);
        target.setAttribute("data-entered", "");
        if (preference.matches || target.contains(document.activeElement)) continue;

        const group = target.closest("[data-reveal-group]");
        const position = group ? (groupCounts.get(group) ?? 0) : 0;
        if (group) groupCounts.set(group, position + 1);

        const reveal = target.animate(
          [{ opacity: 0.82, transform: "translateY(9px)" }, { opacity: 1, transform: "none" }],
          { duration: 400, delay: position * 65, fill: "backwards", easing: "cubic-bezier(.22,.61,.36,1)" },
        );
        animations.add(reveal);
        void reveal.finished.then(
          () => animations.delete(reveal),
          () => animations.delete(reveal),
        );
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    function syncPreference() {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      for (const item of document.querySelectorAll(".home-sections [data-reveal]")) {
        if (preference.matches || revealed.has(item)) continue;
        if (item.getBoundingClientRect().top >= window.innerHeight) {
          observer.observe(item);
        } else if (item.matches(".experience-role")) {
          item.setAttribute("data-entered", "");
        }
      }
    }

    function cancelOnFocus(event: FocusEvent) {
      for (const animation of animations) {
        const effect = animation.effect as KeyframeEffect | null;
        if (event.target instanceof Node && effect?.target?.contains(event.target)) animation.cancel();
      }
    }

    syncPreference();
    preference.addEventListener("change", syncPreference);
    document.addEventListener("focusin", cancelOnFocus);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("focusin", cancelOnFocus);
    };
  }, []);

  return null;
}
