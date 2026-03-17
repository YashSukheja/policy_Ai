import { Brain, User, FileText, CheckCircle, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  { icon: User, label: "User Profile", desc: "Student entrepreneur in agriculture sector" },
  { icon: FileText, label: "Policy Analysis", desc: "Scanning 1,248 policy documents" },
  { icon: CheckCircle, label: "Eligibility Matching", desc: "Cross-referencing user criteria" },
  { icon: Sparkles, label: "Recommendation", desc: "AI-ranked personalized results" },
];

const matchedPolicies = [
  { name: "Startup India Seed Fund", reason: "Supports early stage startups" },
  { name: "PM Mudra Loan", reason: "Supports small businesses" },
  { name: "Skill India Program", reason: "Supports entrepreneurship training" },
];

export default function Reasoning() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Brain className="h-5 w-5 text-primary" />
        <h1 className="text-xl font-bold text-foreground">Policy Reasoning Engine</h1>
      </div>
      <p className="text-sm text-muted-foreground">Visual explainability of how PolicyAI matches you to relevant schemes.</p>

      {/* Reasoning Flow */}
      <div className="bg-card rounded-xl shadow-card p-6">
        <h2 className="font-semibold text-foreground mb-4">Reasoning Flow</h2>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-2 min-w-[140px]">
                <div className={`p-3 rounded-xl ${i === steps.length - 1 ? "gradient-primary" : "bg-primary/10"}`}>
                  <s.icon className={`h-5 w-5 ${i === steps.length - 1 ? "text-primary-foreground" : "text-primary"}`} />
                </div>
                <span className="text-xs font-semibold text-foreground">{s.label}</span>
                <span className="text-xs text-muted-foreground text-center">{s.desc}</span>
              </div>
              {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 mt-[-2rem]" />}
            </div>
          ))}
        </div>
      </div>

      {/* Matching */}
      <div className="bg-card rounded-xl shadow-card p-6">
        <h2 className="font-semibold text-foreground mb-4">Policy Matching Results</h2>
        <div className="bg-muted rounded-lg p-4 mb-4">
          <p className="text-sm font-medium text-foreground">User Profile</p>
          <p className="text-sm text-muted-foreground">Student entrepreneur in agriculture sector.</p>
        </div>
        <div className="space-y-3">
          {matchedPolicies.map((p) => (
            <div key={p.name} className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-primary/30 transition">
              <div>
                <p className="text-sm font-semibold text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">→ {p.reason}</p>
              </div>
              <CheckCircle className="h-4 w-4 text-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
