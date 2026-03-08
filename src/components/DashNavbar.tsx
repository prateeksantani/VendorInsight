import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, LogOut } from "lucide-react";

const dashLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/billing", label: "Billing" },
  { to: "/admin", label: "Admin Console" },
];

export const DashNavbar = () => (
  <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
    <div className="container flex h-16 items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
          <span className="font-display text-lg font-bold text-accent-foreground">V</span>
        </div>
        <span className="font-display text-xl font-bold text-primary">VendorInsights</span>
      </Link>

      <div className="flex items-center gap-6">
        {dashLinks.map((l) => (
          <Link key={l.to} to={l.to} className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors">
            {l.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          <span>john.doe@email.com</span>
        </div>
        <Link to="/">
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-orange-hover">
            <LogOut className="mr-1 h-4 w-4" /> Logout
          </Button>
        </Link>
      </div>
    </div>
  </nav>
);
