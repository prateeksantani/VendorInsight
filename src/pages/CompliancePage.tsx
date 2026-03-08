import { PublicLayout } from "@/components/PublicLayout";
import { ShieldCheck } from "lucide-react";

const CompliancePage = () => (
  <PublicLayout>
    <section className="wave-bg pb-20 pt-16">
      <div className="container max-w-3xl text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary">Data Compliance & Security</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Enterprise-grade security built into every layer of our platform.
        </p>
      </div>
    </section>
    <section className="py-20">
      <div className="container max-w-3xl space-y-6">
        {[
          "End-to-end AES-256 encryption for all data at rest and TLS 1.3 in transit.",
          "SOC 2 Type II certified infrastructure with continuous monitoring.",
          "Regular third-party penetration testing and vulnerability assessments.",
          "GDPR compliant with full data residency options (US, EU, India).",
          "Role-based access control with audit logging for every action.",
          "Automated data retention policies with secure deletion workflows.",
        ].map((item) => (
          <div key={item} className="glass-card flex items-start gap-4 rounded-xl p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <p className="text-sm text-muted-foreground">{item}</p>
          </div>
        ))}
      </div>
    </section>
  </PublicLayout>
);

export default CompliancePage;
