import { useEffect, useState, type ComponentType } from "react";
import { Helmet } from "react-helmet-async";
import Seo from "@/components/Seo";

// Private tool for the owner: not linked, not in the sitemap, and noindex.
// The app loads after the page opens, so normal visitors never download it.
const ReceiptsPage = () => {
  const [App, setApp] = useState<ComponentType | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    import("@/receipts/ReceiptsApp").then((module) => setApp(() => module.default), () => setFailed(true));
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Seo title="Receipts | Safety Plus Car Hire" description="Receipts and invoices for Safety Plus Car Hire." path="/receipts" noindex />
      <Helmet>
        <link rel="manifest" href="/receipts.webmanifest" />
        <meta name="apple-mobile-web-app-title" content="Receipts" />
      </Helmet>
      {App ? <App /> : (
        <p className="p-8 text-center text-muted-foreground">
          {failed ? "The page did not load. Check your internet connection, then open it again." : "Opening your receipts…"}
        </p>
      )}
    </main>
  );
};

export default ReceiptsPage;
