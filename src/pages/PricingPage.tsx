import { PublicLayout } from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "₹4,999/mo",
    features: ["Up to 50 vendors", "Monthly risk scoring", "Excel reports", "Email support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "₹14,999/mo",
    features: ["Up to 500 vendors", "Weekly risk scoring", "Excel + PDF reports", "Trend analysis", "Priority support"],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: ["Unlimited vendors", "Real-time monitoring", "Custom integrations", "Dedicated account manager", "SLA guarantee"],
    cta: "Contact Sales",
    featured: false,
  },
];

const PricingPage = () => (
  <PublicLayout>
    <section className="wave-bg pb-20 pt-16">
      <div className="container text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary">Pricing Plans</h1>
        <p className="mt-4 text-lg text-muted-foreground">Choose the plan that fits your organization.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container grid gap-8 md:grid-cols-3 max-w-5xl">
        {plans.map((p) => (
          <div key={p.name} className={`glass-card flex flex-col rounded-xl overflow-hidden ${p.featured ? "ring-2 ring-accent scale-105" : ""}`}>
            <div className={`py-5 text-center ${p.featured ? "bg-accent" : p.name === "Enterprise" ? "bg-primary" : "bg-blue-soft"}`}>
              <h3 className={`font-display text-xl font-bold ${p.featured || p.name === "Enterprise" ? "text-accent-foreground" : "text-primary"}`}>
                {p.name}
              </h3>
              <p className={`mt-1 text-2xl font-bold ${p.featured || p.name === "Enterprise" ? "text-accent-foreground" : "text-primary"}`}>
                {p.price}
              </p>
            </div>
            <div className="flex flex-1 flex-col p-6">
              {p.features.map((f) => (
                <p key={f} className="flex items-center gap-2 py-1.5 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 shrink-0 text-accent" /> {f}
                </p>
              ))}
              <div className="mt-auto pt-6">
                <Link to={p.name === "Enterprise" ? "/contact" : "/signup"}>
                  <Button className={`w-full ${p.featured ? "bg-accent text-accent-foreground hover:bg-orange-hover" : ""}`} variant={p.featured ? "default" : "outline"}>
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </PublicLayout>
);

export default PricingPage;
