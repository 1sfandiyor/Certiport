import { CreditCard } from "lucide-react";

export type PaymentMethod = "payme" | "click" | "card";

interface Props {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

const methods: { id: PaymentMethod; label: string; description: string }[] = [
  { id: "payme", label: "Payme", description: "Pay via Payme app" },
  { id: "click", label: "Click", description: "Pay via Click app" },
  { id: "card", label: "Bank Card", description: "Visa / Mastercard / Uzcard" },
];

const PaymentMethodSelector = ({ selected, onSelect }: Props) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {methods.map((method) => (
        <button
          key={method.id}
          onClick={() => onSelect(method.id)}
          className={`relative flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
            selected === method.id
              ? "border-primary bg-primary/5 shadow-lg"
              : "border-border bg-card hover:border-primary/40 hover:shadow-md"
          }`}
          style={selected === method.id ? { boxShadow: "var(--glow-primary)" } : {}}
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            selected === method.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
            {method.id === "payme" && <span className="font-bold text-sm">P</span>}
            {method.id === "click" && <span className="font-bold text-sm">C</span>}
            {method.id === "card" && <CreditCard className="w-5 h-5" />}
          </div>
          <div className="text-center">
            <p className="font-semibold text-card-foreground">{method.label}</p>
            <p className="text-sm text-muted-foreground">{method.description}</p>
          </div>
          {selected === method.id && (
            <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-secondary" />
          )}
        </button>
      ))}
    </div>
  );
};

export default PaymentMethodSelector;
