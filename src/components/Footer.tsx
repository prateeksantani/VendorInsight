import { Link } from "react-router-dom";
import { Twitter, Facebook, FileText } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
          <span className="font-display text-sm font-bold text-accent-foreground">V</span>
        </div>
        <span className="font-display text-lg font-bold text-primary">VendorInsights</span>
      </div>

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
        <Link to="/compliance" className="hover:text-accent transition-colors">Terms of Service</Link>
        <span>info@vendorinsights.com</span>
        <span>© 2025</span>
      </div>

      <div className="flex items-center gap-3 text-muted-foreground">
        <FileText className="h-4 w-4 hover:text-accent cursor-pointer transition-colors" />
        <Twitter className="h-4 w-4 hover:text-accent cursor-pointer transition-colors" />
        <Facebook className="h-4 w-4 hover:text-accent cursor-pointer transition-colors" />
      </div>
    </div>
  </footer>
);
