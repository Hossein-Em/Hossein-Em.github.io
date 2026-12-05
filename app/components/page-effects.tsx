"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export function PageEffects() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    function followLegacyLink() {
      if (window.location.pathname !== "/") return;
      const hash = window.location.hash;
      if (hash === "#about" || hash === "#case" || hash === "#ravan") {
        router.replace("/" + hash.slice(1));
      } else if (hash === "#work") {
        router.replace("/");
      }
    }
    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
    return () => window.removeEventListener("hashchange", followLegacyLink);
  }, [router, pathname]);

  useEffect(() => {
    const page = document.querySelector("main .page");
    if (!page || !("IntersectionObserver" in window)) return;
    page.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.style.transitionDelay = Math.min(index, 4) * 55 + "ms";
        element.classList.add("in");
        observer.unobserve(element);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    page.querySelectorAll("[data-reveal]:not(.in)").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      page.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
