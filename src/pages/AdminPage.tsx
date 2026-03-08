import { DashLayout } from "@/components/DashLayout";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const clients = [
  { name: "Acme Corp", runs: 12, lastRun: "2025-10-15" },
  { name: "Beta Industries", runs: 8, lastRun: "2025-10-12" },
  { name: "Gamma Solutions", runs: 5, lastRun: "2025-09-30" },
];

const runs = [
  { id: "RUN-001", client: "Acme Corp", cycle: "2025-10", created: "2025-10-15 14:20 UTC", file: "acme_oct_procurement.xlsx" },
  { id: "RUN-002", client: "Acme Corp", cycle: "2025-09", created: "2025-09-14 10:30 UTC", file: "acme_sep_procurement.xlsx" },
  { id: "RUN-003", client: "Beta Industries", cycle: "2025-10", created: "2025-10-12 09:15 UTC", file: "beta_oct_data.csv" },
  { id: "RUN-004", client: "Gamma Solutions", cycle: "2025-09", created: "2025-09-30 16:45 UTC", file: "gamma_acquisition.xlsx" },
];

const AdminPage = () => (
  <DashLayout>
    <section className="wave-bg pb-8 pt-8">
      <div className="container">
        <h1 className="font-display text-3xl font-bold text-primary">Admin Console</h1>
      </div>
    </section>
    <section className="py-8">
      <div className="container space-y-10">
        {/* Clients */}
        <div>
          <h2 className="font-display text-xl font-bold text-primary mb-4">All Clients</h2>
          <div className="glass-card overflow-hidden rounded-xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Client Name</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Total Runs</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Last Run</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.name} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3">{c.runs}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.lastRun}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Runs */}
        <div>
          <h2 className="font-display text-xl font-bold text-primary mb-4">All Runs</h2>
          <div className="glass-card overflow-hidden rounded-xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Run ID</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Client</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Cycle</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Created At</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">File</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{r.id}</td>
                    <td className="px-4 py-3">{r.client}</td>
                    <td className="px-4 py-3">{r.cycle}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.created}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.file}</td>
                    <td className="px-4 py-3">
                      <Button size="sm" variant="outline" className="gap-1">
                        <Download className="h-3 w-3" /> Report
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </DashLayout>
);

export default AdminPage;
