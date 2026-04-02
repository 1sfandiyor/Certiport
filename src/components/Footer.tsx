import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="py-10 border-t border-border bg-card">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-primary" />
        <span className="font-semibold text-foreground">SecurePay</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
      <p>No sensitive card data is stored on our servers. All payments processed by certified providers.</p>
    </div>
  </footer>
);

export default Footer;
