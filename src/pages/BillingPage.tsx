import { DashLayout } from "@/components/DashLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard } from "lucide-react";

const BillingPage = () => (
  <DashLayout>
    <section className="wave-bg pb-8 pt-8">
      <div className="container">
        <h1 className="font-display text-3xl font-bold text-primary">Billing</h1>
      </div>
    </section>
    <section className="py-12">
      <div className="container max-w-2xl">
        <div className="glass-card rounded-xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Plan</p>
              <h2 className="font-display text-2xl font-bold text-primary">Pro Plan</h2>
            </div>
            <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700">Active</span>
          </div>

          <div className="space-y-2">
            {["Up to 500 vendors", "Weekly risk scoring", "Excel + PDF reports", "Priority support"].map((f) => (
              <p key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent" /> {f}
              </p>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border p-4">
            <CreditCard className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Payment Method</p>
              <p className="text-xs text-muted-foreground">•••• •••• •••• 4242 | Expires 12/26</p>
            </div>
          </div>

          <Button className="w-full bg-accent text-accent-foreground hover:bg-orange-hover">Upgrade Plan</Button>
        </div>
      </div>
    </section>
  </DashLayout>
);

export default BillingPage;
