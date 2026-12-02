const stats = [
  { value: "131+", label: "five-star Google reviews" },
  { value: "500+", label: "customers driven" },
  { value: "24/7", label: "bookings and pickups" },
  { value: "7", label: "South-West cities, plus interstate" },
];

const Stats = () => (
  <section id="stats" className="bg-accent text-accent-foreground">
    <div className="container mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
      {stats.map((stat) => (
        <div key={stat.label}>
          <div className="font-display text-4xl sm:text-5xl font-extrabold leading-none">{stat.value}</div>
          <p className="mt-2 text-sm sm:text-base font-medium text-accent-foreground/75">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
