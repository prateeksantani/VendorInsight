import { PublicLayout } from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Search, BarChart3, FileText, CheckCircle } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

const features = [
  { icon: Search, title: "Monitor", desc: "Track vendor transactions and performance." },
  { icon: BarChart3, title: "Analyze", desc: "Assess risk factors across delivery & finance." },
  { icon: FileText, title: "Report", desc: "Generate detailed reports (Excel + PDF)." },
];

const plans = [
  { name: "Starter", color: "bg-blue-soft", features: ["Up to 50 vendors", "Monthly risk reports", "Email support"], cta: "Get Started" },
  { name: "Pro", color: "bg-accent", features: ["Up to 500 vendors", "Weekly risk reports", "Priority support", "Trend analysis"], cta: "Learn More", featured: true },
  { name: "Enterprise", color: "bg-primary", features: ["Unlimited vendors", "Real-time monitoring", "Dedicated account manager", "Custom integrations"], cta: "Get Started" },
];

const Index = () => (
  <PublicLayout>
    {/* Hero */}
    <section className="wave-bg pb-24 pt-16">
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div className="animate-fade-in-up">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-primary md:text-5xl">
            Streamline Your Vendor Risk Management
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful Solutions for Vendor Security & Compliance.
          </p>
          <div className="mt-8 flex gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-orange-hover px-8">
                Get Started
              </Button>
            </Link>
            <Link to="/product">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-secondary px-8">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
        <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <img src={heroIllustration} alt="VendorInsights Dashboard" className="max-w-md w-full drop-shadow-xl" />
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20">
      <div className="container">
        <h2 className="text-center font-display text-3xl font-bold text-primary">
          Built for Procurement & Risk Management
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="glass-card rounded-xl p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-soft">
                <f.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-primary">{f.title}</h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Pricing Preview */}
    <section className="bg-secondary/50 py-20">
      <div className="container">
        <h2 className="text-center font-display text-3xl font-bold text-primary">Pricing Plans</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className="glass-card flex flex-col rounded-xl overflow-hidden">
              <div className={`${p.featured ? "bg-accent" : p.name === "Enterprise" ? "bg-primary" : "bg-blue-soft"} py-4 text-center`}>
                <h3 className={`font-display text-xl font-bold ${p.featured || p.name === "Enterprise" ? "text-accent-foreground" : "text-primary"}`}>
                  {p.name}
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-6">
                {p.features.map((feat) => (
                  <p key={feat} className="flex items-center gap-2 py-1.5 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 shrink-0 text-accent" />
                    {feat}
                  </p>
                ))}
                <div className="mt-auto pt-6">
                  <Link to={p.name === "Enterprise" ? "/contact" : "/signup"}>
                    <Button
                      className={`w-full ${p.featured ? "bg-accent text-accent-foreground hover:bg-orange-hover" : ""}`}
                      variant={p.featured ? "default" : "outline"}
                    >
                      {p.cta}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Compliance & Privacy */}
    <section className="py-20">
      <div className="container grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-primary">Data Compliance & Security</h2>
          <ul className="mt-4 space-y-3">
            {["End-to-end encryption for all data transfers", "SOC 2 Type II compliant infrastructure", "Regular security audits and penetration testing", "GDPR and data residency support"].map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-primary">Privacy Policy</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Your data privacy is our top priority. VendorInsights collects only the data necessary to provide risk analysis services.
            We never sell or share your data with third parties. All data is encrypted at rest and in transit.
          </p>
          <div className="mt-6 flex gap-3">
            <input
              type="email"
              placeholder="Type here..."
              className="flex-1 rounded-lg border border-border bg-card px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Link to="/signup">
              <Button className="bg-accent text-accent-foreground hover:bg-orange-hover">Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </PublicLayout>
);

export default Index;
