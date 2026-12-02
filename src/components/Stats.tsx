const stats = [
  { value: "131+", label: "five-star Google reviews" },
  { value: "500+", label: "customers driven" },
  { value: "24/7", label: "bookings and pickups" },
  { value: "7", label: "South-West cities, plus interstate" },
];

const Stats = () => (
  <section id="stats" className="bg-background">
    <div className="container mx-auto px-5 sm:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 lg:divide-x divide-border">
      {stats.map((stat) => (
        <div key={stat.label} className="lg:px-8 first:lg:pl-0">
          <div className="font-display text-4xl sm:text-6xl font-black leading-none">{stat.value}</div>
          <p className="mt-2 text-sm sm:text-base font-medium text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
