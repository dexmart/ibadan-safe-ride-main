import InfoLayout from "@/components/InfoLayout";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import AreasServed from "@/components/AreasServed";
import Offices from "@/components/Offices";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { SITE, absoluteUrl } from "@/seo/site";
import hero from "@/assets/fleet/prado-side.webp";

const page = INFO_PAGES.about;

const AboutPage = () => (
  <InfoLayout
    page={page}
    image={hero}
    schema={[
      {
        "@type": "AboutPage",
        url: absoluteUrl(page.path),
        name: page.title,
        description: page.description,
        about: { "@id": `${SITE.url}/#business` },
      },
    ]}
    after={<BookingForm />}
  >
    <Stats />
    <About />
    <AreasServed />
    <Offices />
    <Testimonials />
  </InfoLayout>
);

export default AboutPage;
