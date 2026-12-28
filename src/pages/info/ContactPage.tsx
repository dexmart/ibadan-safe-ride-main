import InfoLayout from "@/components/InfoLayout";
import Contact from "@/components/Contact";
import Offices from "@/components/Offices";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { SITE, absoluteUrl } from "@/seo/site";
import hero from "@/assets/fleet/prado-front.webp";

const page = INFO_PAGES.contact;

const ContactPage = () => (
  <InfoLayout
    page={page}
    image={hero}
    schema={[
      {
        "@type": "ContactPage",
        url: absoluteUrl(page.path),
        name: page.title,
        description: page.description,
        mainEntity: {
          "@type": "ContactPoint",
          telephone: SITE.phone,
          email: SITE.email,
          contactType: "reservations",
          areaServed: "NG",
          hoursAvailable: "Mo-Su 00:00-23:59",
        },
      },
    ]}
  >
    <Contact />
    <Offices />
    <BookingForm />
  </InfoLayout>
);

export default ContactPage;
