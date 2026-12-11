"use client";

import { useEffect } from "react";

/**
 * Cinematic editorial scroll system:
 * - staggered reveals for copy and cards
 * - image masks and layered parallax
 * - section-level transitions
 * - scroll progress indicator
 * - reduced-motion and no-JS fallbacks
 */
export function ScrollMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    root.classList.add("motion-ready");

    const revealGroups = [
      [".intro-grid > *", "reveal-up"],
      [".section-head > *", "reveal-up"],
      [".destination-tile", "reveal-scale"],
      [".way-card", "reveal-up"],
      [".feature-bali .bali-image", "reveal-image"],
      [".feature-bali .bali-copy > *", "reveal-up"],
      [".cruise-copy > *", "reveal-up"],
      [".cruise-image", "reveal-image"],
      [".quote-inner > *", "reveal-up"],
      [".founder-photo", "reveal-image"],
      [".founder-text > *", "reveal-up"],
      [".editorial-card", "reveal-scale"],
      [".page-intro > *", "reveal-up"],
      [".page-hero-content > *", "reveal-up"],
      [".discovery-card", "reveal-scale"],
      [".detail-hero-copy > *", "reveal-up"],
      [".detail-intro > *", "reveal-up"],
      [".detail-steps article", "reveal-side"],
      [".detail-enquire > *", "reveal-up"],
      [".service-grid > *", "reveal-up"],
      [".contact-panel > *", "reveal-up"],
      [".final-cta-content > *", "reveal-up"],
      [".footer-main > *", "reveal-up"],
      [".detail-moment", "reveal-image"],
      [".detail-moment-image", "reveal-image"],
      [".detail-related-card", "reveal-scale"],
      [".detail-faq-list > *", "reveal-up"],
      [".detail-highlights > *", "reveal-up"],
      [".detail-gallery > *", "reveal-image"],
      [".discovery-card-image", "reveal-image"],
      [".service-item", "reveal-up"],
      [".visa-option", "reveal-scale"],
      [".contact-details > *", "reveal-side"],
      [".contact-form > *", "reveal-up"],
      [".google-review-card", "reveal-scale"],
      [".category-idea-card", "reveal-up"],
      [".category-idea-copy > *", "reveal-up"],
      [".holiday-split-card", "reveal-scale"],
      [".home-services-grid > *", "reveal-up"],
      [".destination-places-list > li", "reveal-side"],
      [".destination-places-list li", "reveal-side"],
      [".holiday-plan-cta > *", "reveal-up"],
      [".category-landing-cta > *", "reveal-up"],
      [".destination-mosaic .destination-tile", "reveal-image"],
      [".ways-grid > *", "reveal-scale"],
      [".holiday-category-card", "reveal-scale"],
      [".category-idea-image", "reveal-image"],
      [".discovery-card-image", "reveal-image"],
      [".holiday-split-card", "reveal-up"],
      [".cruise-card-select", "reveal-up"],
      [".experience-card-image", "reveal-image"]
    ] as const;

    const elements: HTMLElement[] = [];
    revealGroups.forEach(([selector, effect]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (el.dataset.motionPrepared) return;
        el.dataset.motionPrepared = "true";
        el.classList.add("scroll-reveal", effect);
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 5) * 95}ms`);
        elements.push(el);
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((el) => observer.observe(el));

    // Re-scan cards inserted by filters or client-side navigation.
    const scanInserted = (rootNode: ParentNode) => {
      revealGroups.forEach(([selector, effect]) => {
        rootNode.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (el.dataset.motionPrepared) return;
          el.dataset.motionPrepared = "true";
          el.classList.add("scroll-reveal", effect);
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 5) * 95}ms`);
          observer.observe(el);
        });
      });
    };
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) scanInserted(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    const parallax = Array.from(document.querySelectorAll<HTMLElement>(
      ".hero-bg, .destination-tile img, .bali-image img, .cruise-image img, .founder-photo img, .editorial-card .card-img img, .page-hero-bg, .detail-hero img"
    ));
    parallax.forEach((el) => el.classList.add("parallax-layer"));

    // A single RAF-throttled scroll listener drives both the progress line and
    // restrained image drift. No layout reads are made outside the animation frame.
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--page-progress", `${(window.scrollY / max) * 100}%`);
      const vh = window.innerHeight;
      parallax.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const center = rect.top + rect.height / 2;
        const offset = (center - vh / 2) / vh;
        el.style.setProperty("--parallax-y", `${offset * -22}px`);
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("motion-ready");
      root.style.removeProperty("--page-progress");
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
