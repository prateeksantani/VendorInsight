import { DashNavbar } from "./DashNavbar";
import { Footer } from "./Footer";

export const DashLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <DashNavbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);
