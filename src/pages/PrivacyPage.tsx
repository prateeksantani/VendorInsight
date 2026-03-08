import { PublicLayout } from "@/components/PublicLayout";

const PrivacyPage = () => (
  <PublicLayout>
    <section className="wave-bg pb-20 pt-16">
      <div className="container max-w-3xl text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary">Privacy Policy</h1>
      </div>
    </section>
    <section className="py-20">
      <div className="container max-w-3xl space-y-8">
        {[
          { title: "Information We Collect", content: "We collect only the data necessary to provide our vendor risk analysis services, including business contact information and uploaded procurement data files." },
          { title: "How We Use Your Data", content: "Your data is processed solely for generating vendor risk scores and reports. We do not sell, rent, or share your data with third parties for marketing purposes." },
          { title: "Data Security", content: "All data is encrypted at rest using AES-256 and in transit using TLS 1.3. Access is restricted via role-based controls and multi-factor authentication." },
          { title: "Data Retention", content: "We retain your data for the duration of your subscription plus 90 days. You may request data deletion at any time by contacting support." },
          { title: "Your Rights", content: "You have the right to access, correct, delete, or export your data. Contact us at privacy@vendorinsights.com for any requests." },
        ].map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-xl font-bold text-primary">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.content}</p>
          </div>
        ))}
      </div>
    </section>
  </PublicLayout>
);

export default PrivacyPage;
