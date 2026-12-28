import { Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/seo/site";

// Show only the Google rating here. Add a customer's words only if the review is real,
// the words are exact, and the customer agrees that we can use them.
const Testimonials = () => (
  <section id="testimonials" className="py-20 lg:py-28 bg-secondary">
    <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-5">
        <div className="flex text-accent mb-3" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="w-6 h-6 fill-current" />
          ))}
        </div>
        <p className="font-display text-7xl sm:text-8xl font-black leading-none">
          {GOOGLE_REVIEWS.rating}
          <span className="text-3xl sm:text-4xl"> out of 5</span>
        </p>
        <p className="text-muted-foreground mt-3">
          Average of {GOOGLE_REVIEWS.count} Google reviews, {GOOGLE_REVIEWS.checked}
        </p>
      </div>
      <div className="lg:col-span-7">
        <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-6">Read what our customers say</h2>
        <p className="text-lg text-muted-foreground max-w-xl mb-8">
          Our customers write their reviews on Google, in their own words. Read them before you book.
        </p>
        <a
          href={GOOGLE_REVIEWS.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-ink text-primary-foreground font-semibold px-7 py-4 hover:bg-ink/85 transition-colors"
        >
          Read our Google reviews
        </a>
      </div>
    </div>
  </section>
);

export default Testimonials;
