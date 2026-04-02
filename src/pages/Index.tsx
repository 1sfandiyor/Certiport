import HeroSection from "@/components/HeroSection";
import PaymentForm from "@/components/PaymentForm";
import SecuritySection from "@/components/SecuritySection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <HeroSection />
    <PaymentForm />
    <SecuritySection />
    <Footer />
  </div>
);

export default Index;
