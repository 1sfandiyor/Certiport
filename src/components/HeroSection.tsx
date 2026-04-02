import heroImage from "@/assets/hero-payment.png";
import { Shield, Lock, CreditCard } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: "var(--hero-gradient)" }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground/80 text-sm mb-6 animate-fade-in-up">
              <Shield className="w-4 h-4" />
              <span>PCI DSS Compliant · No Card Data Stored</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Secure Payments,{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, hsl(175 60% 55%), hsl(175 60% 70%))" }}>
                Simplified
              </span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/70 mb-8 max-w-lg animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Accept payments via Payme, Click, and bank cards through trusted third-party providers. Your card data never touches our servers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <a href="#payment" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold text-lg hover:brightness-110 transition-all shadow-lg">
                <CreditCard className="w-5 h-5" />
                Make a Payment
              </a>
              <a href="#security" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-primary-foreground/20 text-primary-foreground font-semibold text-lg hover:bg-primary-foreground/10 transition-all">
                <Lock className="w-4 h-4" />
                Learn More
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center animate-float">
            <img
              src={heroImage}
              alt="Secure payment illustration showing shield, card and mobile device"
              width={800}
              height={600}
              className="w-full max-w-md lg:max-w-lg drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
