import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { CatalogSection } from "@/components/CatalogSection";
import { AboutSection } from "@/components/AboutSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <CatalogSection />
        <AboutSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster theme="dark" position="bottom-left" richColors />
    </div>
  );
}

export default App;
