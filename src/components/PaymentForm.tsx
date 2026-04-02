import { useState } from "react";
import { Shield, ArrowRight, Lock } from "lucide-react";
import PaymentMethodSelector, { type PaymentMethod } from "./PaymentMethodSelector";
import { useToast } from "@/hooks/use-toast";

const PaymentForm = () => {
  const [method, setMethod] = useState<PaymentMethod>("payme");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      toast({ title: "Invalid amount", description: "Please enter a valid payment amount.", variant: "destructive" });
      return;
    }
    // In production, this would redirect to the third-party provider
    toast({
      title: "Redirecting to payment provider",
      description: `You will be redirected to ${method === "payme" ? "Payme" : method === "click" ? "Click" : "secure card gateway"} to complete your payment of ${Number(amount).toLocaleString()} UZS.`,
    });
  };

  return (
    <section id="payment" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Make a Payment
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose your preferred payment method below
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-8 border border-border"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <PaymentMethodSelector selected={method} onSelect={setMethod} />

          <div className="mt-8 space-y-5">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-foreground mb-2">
                Amount (UZS)
              </label>
              <input
                id="amount"
                type="number"
                min="100"
                placeholder="e.g. 100,000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow text-lg"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                Description (optional)
              </label>
              <input
                id="description"
                type="text"
                maxLength={200}
                placeholder="What is this payment for?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:brightness-110 transition-all shadow-lg"
          >
            <Lock className="w-5 h-5" />
            Pay Securely
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Your payment is processed securely by a third-party provider</span>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PaymentForm;
