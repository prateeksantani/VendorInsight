import { PublicLayout } from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactPage = () => (
  <PublicLayout>
    <section className="wave-bg pb-20 pt-16">
      <div className="container max-w-3xl text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary">Contact Us</h1>
        <p className="mt-4 text-lg text-muted-foreground">Get in touch with our team.</p>
      </div>
    </section>
    <section className="py-20">
      <div className="container grid gap-12 max-w-4xl md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Mail className="h-5 w-5 text-accent" /> info@vendorinsights.com
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="h-5 w-5 text-accent" /> +91 98765 43210
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="h-5 w-5 text-accent" /> Mumbai, India
          </div>
        </div>
        <form className="glass-card space-y-4 rounded-xl p-6" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your Name" className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <input placeholder="Email Address" type="email" className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <textarea placeholder="Your Message" rows={4} className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <Button className="w-full bg-accent text-accent-foreground hover:bg-orange-hover">Send Message</Button>
        </form>
      </div>
    </section>
  </PublicLayout>
);

export default ContactPage;
