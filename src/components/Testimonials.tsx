import { Star } from "lucide-react";

const lead = {
  name: "Blessing A.",
  text: "Very reliable and professional service. The driver was courteous and the car was spotlessly clean. I'll definitely use them again for my next trip.",
};

const testimonials = [
  { name: "Oluwaseun M.", text: "They picked me up from the airport on time and the journey was smooth and comfortable. Best car hire service in Ibadan." },
  { name: "Taiwo O.", text: "The pricing was transparent and fair. Safety Plus lives up to their name. I felt safe throughout the journey." },
  { name: "Adebayo K.", text: "The car was spotless and the driver very professional. They made my business trip stress-free." },
  { name: "Chioma N.", text: "I was impressed by their punctuality. The vehicle was clean and comfortable. Best car hire experience in Ibadan." },
];

const GOOGLE = "https://www.google.com/search?hl=en-GB&gl=ng&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-4">
            <div className="flex text-accent mb-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <p className="font-display text-6xl font-extrabold leading-none">131+</p>
            <p className="text-muted-foreground mt-2 mb-4">five-star reviews on Google</p>
            <a href={GOOGLE} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-primary">
              Read them on Google
            </a>
          </div>
          <blockquote className="lg:col-span-8">
            <p className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-6">"{lead.text}"</p>
            <footer className="font-semibold">{lead.name}</footer>
          </blockquote>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <p className="text-foreground/85 mb-5">"{t.text}"</p>
              <footer className="font-semibold text-sm">{t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
