import { useEffect, useRef, useState } from "react";
import { CITY_PAGES } from "@/seo/pages";
import { GOOGLE_REVIEWS } from "@/seo/site";

const stats = [
  { value: GOOGLE_REVIEWS.rating, suffix: "/5", label: "average Google rating", fixed: true },
  { value: GOOGLE_REVIEWS.count, suffix: "", label: "Google reviews" },
  { value: 24, suffix: "/7", label: "bookings and pickups", fixed: true },
  { value: CITY_PAGES.length, suffix: "", label: "main areas, plus trips across Nigeria" },
];

// Shows the final number in the prerendered HTML (for search engines),
// then counts up from 0 once the strip scrolls into view.
const Counter = ({ value, suffix, start }: { value: number; suffix: string; start: boolean }) => {
  const [n, setN] = useState(value);
  const ran = useRef(false);

  useEffect(() => {
    if (!start || ran.current) return;
    ran.current = true;
    const duration = 1600;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <>
      {n}
      {suffix}
    </>
  );
};

const Stats = () => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} className="bg-background">
      <div className="container mx-auto px-5 sm:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 lg:divide-x divide-border">
        {stats.map((stat) => (
          <div key={stat.label} className="lg:px-8 first:lg:pl-0">
            <div className="font-display text-4xl sm:text-6xl font-black leading-none tabular-nums">
              {"fixed" in stat ? `${stat.value}${stat.suffix}` : <Counter value={Number(stat.value)} suffix={stat.suffix} start={inView} />}
            </div>
            <p className="mt-2 text-sm sm:text-base font-medium text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
