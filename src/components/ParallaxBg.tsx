import { useEffect, useRef } from "react";

// Full-bleed hero photo that drifts slower than the page (parallax),
// with dark fades so white text on top stays readable.
const ParallaxBg = ({ src, priority = false }: { src: string; priority?: boolean }) => {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ref.current) ref.current.style.transform = `translate3d(0, ${window.scrollY * 0.35}px, 0) scale(1.12)`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        ref={ref}
        src={src}
        alt=""
        {...(priority ? { fetchpriority: "high" } : { loading: "lazy" as const })}
        className="absolute inset-0 w-full h-full object-cover scale-[1.12] will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
    </div>
  );
};

export default ParallaxBg;
