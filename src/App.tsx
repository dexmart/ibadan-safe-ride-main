import { Toaster as Sonner } from "@/components/ui/sonner";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ServicePage from "./pages/ServicePage";
import AreasWeServe from "./pages/AreasWeServe";
import BlogIndex from "./pages/BlogIndex";
import BlogPostPage from "./pages/BlogPostPage";
import FaqPage from "./pages/FaqPage";
import NotFound from "./pages/NotFound";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import ReceiptsPage from "./pages/ReceiptsPage";
import ServicesPage from "./pages/info/ServicesPage";
import FleetPage from "./pages/info/FleetPage";
import PricingPage from "./pages/info/PricingPage";
import AboutPage from "./pages/info/AboutPage";
import ContactPage from "./pages/info/ContactPage";
import { LANDING_PAGES } from "./seo/pages";
import { BLOG_POSTS } from "./seo/blog";
import { useScrollToHash } from "./hooks/useScrollToHash";

const ScrollManager = () => {
  useScrollToHash();
  return null;
};

// The router itself is supplied by the caller: BrowserRouter in main.tsx,
// StaticRouter in entry-server.tsx (build-time prerendering).
const App = () => (
  <>
    <Sonner />
    <ScrollManager />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/areas-we-serve" element={<AreasWeServe />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/fleet" element={<FleetPage />} />
      <Route path="/car-rental-prices" element={<PricingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      {LANDING_PAGES.map((page) => (
        <Route key={page.path} path={page.path} element={<ServicePage page={page} />} />
      ))}
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/blog" element={<BlogIndex />} />
      {BLOG_POSTS.map((post) => (
        <Route key={post.slug} path={`/blog/${post.slug}`} element={<BlogPostPage post={post} />} />
      ))}
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/receipts" element={<ReceiptsPage />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default App;
