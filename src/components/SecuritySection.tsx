import { Shield, Lock, Eye, Server } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "PCI DSS Compliant",
    description: "All transactions processed through certified payment providers that meet the highest security standards.",
  },
  {
    icon: Lock,
    title: "Zero Card Storage",
    description: "We never store, process, or have access to your card numbers. Everything stays with the payment provider.",
  },
  {
    icon: Eye,
    title: "End-to-End Encryption",
    description: "All data transmitted between you and payment providers is encrypted using TLS 1.3.",
  },
  {
    icon: Server,
    title: "Tokenized Payments",
    description: "Card details are replaced with secure tokens, ensuring your sensitive data is never exposed.",
  },
];

const SecuritySection = () => {
  return (
    <section id="security" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Security First
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Your Security is Our Priority
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We follow industry best practices to ensure every transaction is safe and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all group"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
