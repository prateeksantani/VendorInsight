import { PublicLayout } from "@/components/PublicLayout";
import { CheckCircle, Upload, BarChart3, TrendingUp, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  { icon: Upload, title: "Upload Procurement Data", desc: "Upload your CSV or Excel files containing vendor transaction data." },
  { icon: BarChart3, title: "Data Cleaning & Normalization", desc: "Our engine automatically cleans, deduplicates, and normalizes your data." },
  { icon: TrendingUp, title: "Risk Scoring Engine", desc: "Proprietary algorithms assess vendor risk across multiple dimensions." },
  { icon: CheckCircle, title: "Trends & Alerts", desc: "Monitor risk score changes cycle-over-cycle with automated alerts." },
  { icon: FileText, title: "Executive Reporting", desc: "Download comprehensive Excel and PDF reports for stakeholders." },
];

const ProductPage = () => (
  <PublicLayout>
    <section className="wave-bg pb-20 pt-16">
      <div className="container max-w-3xl text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary">How VendorInsights Works</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          From raw procurement data to actionable vendor risk intelligence in minutes.
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-3xl space-y-8">
        {steps.map((s, i) => (
          <div key={s.title} className="glass-card flex items-start gap-6 rounded-xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-accent font-display font-bold text-lg">
              {i + 1}
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-primary">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link to="/signup">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-orange-hover px-8">
            Get Started Free
          </Button>
        </Link>
      </div>
    </section>
  </PublicLayout>
);

export default ProductPage;
