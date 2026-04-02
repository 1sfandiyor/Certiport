import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Shield, LogOut, Save, CreditCard } from "lucide-react";

interface PaymentSetting {
  id: string;
  method: string;
  recipient_name: string | null;
  recipient_account: string | null;
  recipient_bank: string | null;
  recipient_card_number: string | null;
  is_active: boolean;
}

const methodLabels: Record<string, string> = {
  payme: "Payme",
  click: "Click",
  card: "Bank Karta",
};

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const [settings, setSettings] = useState<PaymentSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate("/admin/login");
    }
  }, [user, isAdmin, authLoading, navigate]);

  useEffect(() => {
    if (user && isAdmin) {
      fetchSettings();
    }
  }, [user, isAdmin]);

  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from("payment_settings")
      .select("*")
      .order("method");
    if (error) {
      toast({ title: "Xatolik", description: error.message, variant: "destructive" });
    } else {
      setSettings(data || []);
    }
    setLoading(false);
  };

  const updateSetting = async (setting: PaymentSetting) => {
    setSaving(setting.id);
    const { error } = await supabase
      .from("payment_settings")
      .update({
        recipient_name: setting.recipient_name,
        recipient_account: setting.recipient_account,
        recipient_bank: setting.recipient_bank,
        recipient_card_number: setting.recipient_card_number,
        is_active: setting.is_active,
        updated_by: user?.id,
      })
      .eq("id", setting.id);

    setSaving(null);
    if (error) {
      toast({ title: "Xatolik", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Saqlandi", description: `${methodLabels[setting.method]} ma'lumotlari yangilandi.` });
    }
  };

  const handleChange = (id: string, field: keyof PaymentSetting, value: string | boolean) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login");
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Yuklanmoqda...</p>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Chiqish
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <h2 className="text-2xl font-bold text-foreground mb-6">To'lov sozlamalari</h2>
        <p className="text-muted-foreground mb-8">
          Har bir to'lov usuli uchun qabul qiluvchining ma'lumotlarini kiriting. Foydalanuvchilar bu ma'lumotlarni ko'rmaydi.
        </p>

        <div className="space-y-6">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="bg-card rounded-2xl p-6 border border-border"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {setting.method === "card" ? (
                      <CreditCard className="w-5 h-5 text-primary" />
                    ) : (
                      <span className="font-bold text-primary">
                        {setting.method === "payme" ? "P" : "C"}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {methodLabels[setting.method]}
                  </h3>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <span className="text-sm text-muted-foreground">
                    {setting.is_active ? "Faol" : "Nofaol"}
                  </span>
                  <input
                    type="checkbox"
                    checked={setting.is_active}
                    onChange={(e) => handleChange(setting.id, "is_active", e.target.checked)}
                    className="w-5 h-5 rounded accent-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Qabul qiluvchi ismi</label>
                  <input
                    type="text"
                    value={setting.recipient_name || ""}
                    onChange={(e) => handleChange(setting.id, "recipient_name", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                    placeholder="Ism Familiya"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Karta raqami</label>
                  <input
                    type="text"
                    value={setting.recipient_card_number || ""}
                    onChange={(e) => handleChange(setting.id, "recipient_card_number", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                    placeholder="8600 1234 5678 9012"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Hisob raqami</label>
                  <input
                    type="text"
                    value={setting.recipient_account || ""}
                    onChange={(e) => handleChange(setting.id, "recipient_account", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                    placeholder="Hisob raqami"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Bank nomi</label>
                  <input
                    type="text"
                    value={setting.recipient_bank || ""}
                    onChange={(e) => handleChange(setting.id, "recipient_bank", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                    placeholder="Bank nomi"
                  />
                </div>
              </div>

              <button
                onClick={() => updateSetting(setting)}
                disabled={saving === setting.id}
                className="mt-5 flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving === setting.id ? "Saqlanmoqda..." : "Saqlash"}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
