import { DashLayout } from "@/components/DashLayout";
import { Button } from "@/components/ui/button";
import { Download, Upload, TrendingUp, TrendingDown, Minus } from "lucide-react";

const scores = [
  { id: "VND-001", name: "TechSolutions Ltd", score: 58, confidence: "High", band: "Medium", driver: "Dependency risk moderate" },
  { id: "VND-002", name: "Global Logistics LLC", score: 75, confidence: "Medium", band: "High", driver: "Delivery risk high" },
  { id: "VND-003", name: "SupplyChain Pros", score: 49, confidence: "Medium", band: "Medium", driver: "Delivery risk moderate" },
  { id: "VND-004", name: "Smith Holdings Inc.", score: 62, confidence: "High", band: "Medium", driver: "Financial risk increasing" },
  { id: "VND-005", name: "Pinnacle Services", score: 88, confidence: "High", band: "High", driver: "Overall risk elevated" },
];

const trends = [
  { id: "VND-002", name: "Global Logistics LLC", now: 75, prev: 72, change: 3, confidence: "Medium" },
  { id: "VND-004", name: "Smith Holdings Inc.", now: 62, prev: 68, change: -6, confidence: "High" },
  { id: "VND-001", name: "TechSolutions Ltd", now: 58, prev: 55, change: 3, confidence: "High" },
  { id: "VND-003", name: "SupplyChain Pros", now: 49, prev: 50, change: -1, confidence: "Medium" },
];

const bandColor = (band: string) => {
  if (band === "High") return "bg-destructive/10 text-destructive";
  if (band === "Medium") return "bg-accent/10 text-accent";
  return "bg-green-100 text-green-700";
};

const DashboardPage = () => (
  <DashLayout>
    <section className="wave-bg pb-8 pt-8">
      <div className="container">
        <h1 className="font-display text-3xl font-bold text-primary">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          <span className="font-medium text-foreground">Client:</span> Acme Corp.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Cycle (YYYY-MM):</span>
            <select className="rounded-lg border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent">
              <option>2025-10</option>
              <option>2025-09</option>
              <option>2025-08</option>
            </select>
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-orange-hover">
            <Download className="mr-2 h-4 w-4" /> Download Report
          </Button>
        </div>
      </div>
    </section>

    <section className="py-8">
      <div className="container space-y-10">
        {/* Latest Scores */}
        <div>
          <h2 className="font-display text-xl font-bold text-primary mb-4">Latest Scores</h2>
          <div className="glass-card overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Vendor ID</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Vendor Name</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Risk Score</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Confidence</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Risk Band</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Top Drivers</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map((s) => (
                    <tr key={s.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-medium">{s.id}</td>
                      <td className="px-4 py-3">{s.name}</td>
                      <td className="px-4 py-3 font-bold">{s.score}</td>
                      <td className="px-4 py-3">
                        <span className={`${s.confidence === "High" ? "text-accent" : "text-muted-foreground"}`}>{s.confidence}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${bandColor(s.band)}`}>{s.band}</span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{s.driver}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Trends */}
        <div>
          <h2 className="font-display text-xl font-bold text-primary mb-4">Trends vs Previous Run (Same Cycle)</h2>
          <div className="glass-card overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Vendor ID</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Vendor Name</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Risk Now</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Risk Prev</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Δ (Change)</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Confidence Now</th>
                  </tr>
                </thead>
                <tbody>
                  {trends.map((t) => (
                    <tr key={t.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-medium">{t.id}</td>
                      <td className="px-4 py-3">{t.name}</td>
                      <td className="px-4 py-3 font-bold">{t.now}</td>
                      <td className="px-4 py-3">{t.prev}</td>
                      <td className="px-4 py-3">
                        <span className={`flex items-center gap-1 font-bold ${t.change > 0 ? "text-accent" : t.change < 0 ? "text-destructive" : "text-muted-foreground"}`}>
                          {t.change > 0 ? <TrendingUp className="h-4 w-4" /> : t.change < 0 ? <TrendingDown className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
                          {t.change > 0 ? "+" : ""}{t.change}
                        </span>
                      </td>
                      <td className="px-4 py-3">{t.confidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Upload */}
        <div>
          <h2 className="font-display text-xl font-bold text-primary mb-4">Upload New Data</h2>
          <div className="glass-card rounded-xl p-8">
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-12 text-center hover:border-accent transition-colors">
              <Upload className="h-10 w-10 text-accent mb-3" />
              <p className="text-foreground font-medium">Drag and drop file here. <span className="text-muted-foreground text-sm">csv, xlsx</span></p>
              <Button className="mt-4 bg-accent text-accent-foreground hover:bg-orange-hover">Upload for Analysis</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </DashLayout>
);

export default DashboardPage;
