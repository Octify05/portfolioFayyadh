"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const all = <T extends Element = HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));

/**
 * Every scroll effect on the site, driven by data attributes, so the sections
 * stay server rendered and readable without script.
 *
 * data-theme="light"  header switches to dark text over this block
 * data-mask           clip reveal      data-lines  rise reveal
 * data-words          words light up   data-speed  parallax
 * data-slide          enters from a side
 * data-hscroll        pinned horizontal reel (wide screens only)
 */
export default function Motion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const bar = document.querySelector<HTMLElement>(".bar");
      const under = new Set<Element>();
      const media = gsap.matchMedia();
      const cleanups: (() => void)[] = [];

      // The reel is measured first: pinning it moves everything below.
      media.add("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
        all("[data-hscroll]").forEach((reel) => {
          const track = reel.querySelector<HTMLElement>("[data-track]");
          if (!track) return;
          reel.dataset.pinned = "true";
          const distance = () => Math.max(0, track.scrollWidth - reel.clientWidth);
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: reel,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });
          // Keyboard users land on a frame that is off to the side: bring it in.
          const onFocus = (event: FocusEvent) => {
            const item = (event.target as HTMLElement).closest<HTMLElement>(".reel-item");
            const trigger = tween.scrollTrigger;
            if (!item || !trigger) return;
            reel.scrollLeft = 0;
            const progress = Math.min(1, item.offsetLeft / (distance() || 1));
            window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start) });
          };
          reel.addEventListener("focusin", onFocus);
          cleanups.push(() => {
            reel.removeEventListener("focusin", onFocus);
            delete reel.dataset.pinned;
          });
        });
      });

      // The two halves slide in only where they sit side by side.
      media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        all("[data-slide]").forEach((el) => {
          gsap.from(el, {
            xPercent: Number(el.dataset.slide) * 30,
            opacity: 0.2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "top 35%", scrub: 0.6 },
          });
        });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        all("[data-lines]").forEach((el) => {
          gsap.from(el, {
            yPercent: 40,
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        all("[data-mask]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 88%", once: true } },
          );
        });

        all("[data-words]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll("[data-word]"),
            { opacity: 0.16 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 60%", scrub: true } },
          );
        });

        all("[data-speed]").forEach((el) => {
          const distance = () => Number(el.dataset.speed) * window.innerHeight * 0.5;
          const inHero = Boolean(el.closest("[data-hero], .hero-name"));
          gsap.fromTo(
            el,
            { y: () => (inHero ? 0 : distance()) },
            {
              y: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: inHero ? "top top" : "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // The hero contour fields drift a little with the pointer.
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        if (hero && window.matchMedia("(pointer: fine)").matches) {
          const move = (event: PointerEvent) => {
            gsap.to(hero.querySelectorAll(".rings-a"), { x: (event.clientX / window.innerWidth - 0.5) * 36, y: (event.clientY / window.innerHeight - 0.5) * 24, duration: 1.2, ease: "power2.out" });
            gsap.to(hero.querySelectorAll(".rings-b"), { x: (0.5 - event.clientX / window.innerWidth) * 36, y: (0.5 - event.clientY / window.innerHeight) * 24, duration: 1.2, ease: "power2.out" });
          };
          hero.addEventListener("pointermove", move);
          cleanups.push(() => hero.removeEventListener("pointermove", move));
        }
      });

      all('[data-theme="light"]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 2.5rem",
          end: "bottom 2.5rem",
          onToggle: ({ isActive }) => {
            if (isActive) under.add(el);
            else under.delete(el);
            if (bar) bar.dataset.on = under.size ? "light" : "dark";
          },
        });
      });

      ScrollTrigger.create({
        start: 90,
        end: "max",
        onToggle: ({ isActive }) => bar?.toggleAttribute("data-scrolled", isActive),
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      // A direct visit to /#section has to be re-aimed once the reel has its space.
      if (window.location.hash) {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      }

      return () => {
        cleanups.forEach((clean) => clean());
        media.revert();
        if (bar) {
          delete bar.dataset.on;
          bar.removeAttribute("data-scrolled");
        }
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
