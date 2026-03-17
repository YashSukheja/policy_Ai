import { Radar, ArrowRight, Bell } from "lucide-react";

const opportunities = [
  {
    title: "AgriTech Innovation Grant Program",
    benefit: "Government funding for agriculture technology startups.",
    eligibility: "Student founders building AgriTech solutions.",
    insight: "This scheme matches your interest in agriculture entrepreneurship.",
    isNew: true,
  },
  {
    title: "National Startup Awards 2026",
    benefit: "Recognition and grants up to ₹10 Lakhs for innovative startups.",
    eligibility: "Startups registered under Startup India.",
    insight: "Aligns with your entrepreneurship profile.",
    isNew: true,
  },
  {
    title: "Green Technology Fund",
    benefit: "Subsidies for sustainable technology development.",
    eligibility: "Companies working on climate-tech solutions.",
    insight: "Matches your interest in sustainable agriculture.",
    isNew: false,
  },
];

export default function Opportunities() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Radar className="h-5 w-5 text-secondary" />
        <h1 className="text-xl font-bold text-foreground">Policy Opportunity Scanner</h1>
      </div>
      <p className="text-sm text-muted-foreground">AI automatically detects new policy opportunities relevant to your profile.</p>
      <div className="space-y-4">
        {opportunities.map((o) => (
          <div key={o.title} className={`bg-card rounded-xl shadow-card p-6 ${o.isNew ? "border-l-4 border-secondary" : ""} animate-fade-in`}>
            <div className="flex items-center gap-2 mb-2">
              {o.isNew && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary/10 text-secondary flex items-center gap-1">
                  <Bell className="h-3 w-3" /> New Opportunity Detected
                </span>
              )}
            </div>
            <h3 className="font-bold text-foreground">{o.title}</h3>
            <p className="text-sm text-muted-foreground mt-1"><span className="font-medium text-foreground">Benefit:</span> {o.benefit}</p>
            <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Eligibility:</span> {o.eligibility}</p>
            <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">AI Insight:</span> {o.insight}</p>
            <button className="mt-3 px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition flex items-center gap-2">
              View Opportunity <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
