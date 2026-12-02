import aboutImage from "@/assets/clean/car-prado-side.jpg";
import interiorImage from "@/assets/clean/car-prado-black.jpg";

const promises = [
  ["Vetted drivers", "Courteous, background-checked and on time, with local knowledge of every route we drive."],
  ["Clean, air-conditioned cars", "Every car is inspected and cleaned before each trip."],
  ["Clear prices", "You get the full quote before you book. No surprises at drop-off."],
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-8">
              Built on trust, driven by safety
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
              <p>
                At Safety Plus Car Hire, we make every trip safe, smooth and stress-free. Our drivers are
                courteous and professional, our cars are clean and air-conditioned, and our prices are
                transparent.
              </p>
              <p>
                We serve Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti every day. Whether it's an
                airport transfer, a business trip, a Lagos to Ibadan journey or a weekend getaway, we'll get
                you there on time with comfort and care.
              </p>
            </div>

            <dl className="mt-12 divide-y divide-border border-y border-border">
              {promises.map(([title, text]) => (
                <div key={title} className="grid sm:grid-cols-[14rem_1fr] gap-1 sm:gap-6 py-5">
                  <dt className="font-display text-lg font-bold">{title}</dt>
                  <dd className="text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src={aboutImage}
              alt="Clean Toyota Prado SUV for hire in Ibadan"
              loading="lazy"
              className="col-span-2 rounded-[1.5rem] w-full aspect-[4/3] object-cover"
            />
            <img
              src={interiorImage}
              alt="Black Toyota Prado from the Safety Plus fleet"
              loading="lazy"
              className="rounded-[1.5rem] w-full aspect-[4/3] object-cover"
            />
            <div className="rounded-[1.5rem] bg-accent p-6 flex flex-col justify-end">
              <div className="font-display text-4xl font-black leading-none">24/7</div>
              <div className="mt-2 font-medium text-ink/75">Pickups day and night, every day of the year.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
