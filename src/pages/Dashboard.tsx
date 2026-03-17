import { useState, useEffect } from "react";
import { FileText, Users, Globe, BarChart3, Send, Bot, Sparkles, Tag, Radar, ArrowRight } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { SchemeCard } from "@/components/SchemeCard";

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [showResponse, setShowResponse] = useState(false);
  const [stats, setStats] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [aiResponse, setAiResponse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await fetch("http://localhost:8000/stats");
        if (!statsRes.ok) throw new Error("Stats fetch failed");
        const statsData = await statsRes.json();
        
        // Add icons back to stats
        const icons = [FileText, BarChart3, Globe, Users];
        const enrichedStats = statsData.map((s: any, i: number) => ({ ...s, icon: icons[i] || FileText }));
        setStats(enrichedStats);

        const recsRes = await fetch("http://localhost:8000/recommendations");
        if (!recsRes.ok) throw new Error("Recommendations fetch failed");
        const recsData = await recsRes.json();
        setRecommendations(recsData.slice(0, 3));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAiAnalyze = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: query }] }),
      });
      if (!res.ok) throw new Error("Chat fetch failed");
      const data = await res.json();
      
      const policiesRes = await fetch(`http://localhost:8000/policies`);
      if (!policiesRes.ok) throw new Error("Policies fetch failed");
      const allPolicies = await policiesRes.json();
      const matches = allPolicies.filter((p: any) => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3);
      
      setAiResponse(matches);
      setShowResponse(true);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Hero */}
      <div className="gradient-hero rounded-2xl p-8 text-primary-foreground animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">AI Powered Public Policy Intelligence</h1>
        <p className="text-primary-foreground/80 mb-6 max-w-xl">
          Discover government schemes and policies personalized for you using Agentic AI.
        </p>
        <div className="bg-card/10 backdrop-blur-sm rounded-xl p-1 flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask PolicyAI something like: I am a student starting an agriculture startup. Which government schemes can support me?"
            className="flex-1 bg-transparent px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 outline-none"
            onKeyDown={(e) => e.key === 'Enter' && handleAiAnalyze()}
          />
          <button
            onClick={handleAiAnalyze}
            disabled={loading}
            className="px-5 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm flex items-center gap-2 hover:opacity-90 transition shrink-0"
          >
            <Sparkles className="h-4 w-4" /> {loading ? "Analyzing..." : "Analyze with AI"}
          </button>
        </div>
      </div>

      {/* AI Response */}
      {showResponse && (
        <div className="bg-card rounded-xl shadow-card p-6 animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg gradient-primary"><Bot className="h-4 w-4 text-primary-foreground" /></div>
            <h2 className="font-semibold text-foreground">Recommended Government Schemes</h2>
          </div>
          <div className="grid gap-3">
            {aiResponse.length > 0 ? (
              aiResponse.map((s) => (
                <div key={s.name} className="border border-border rounded-lg p-4 hover:border-primary/30 transition">
                  <h3 className="font-semibold text-foreground text-sm">{s.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1"><span className="font-medium">Benefit:</span> {s.benefits}</p>
                  <p className="text-xs text-muted-foreground"><span className="font-medium">Eligibility:</span> {s.eligibility}</p>
                  <button className="mt-2 text-xs text-primary font-medium flex items-center gap-1">View Details <ArrowRight className="h-3 w-3" /></button>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No specific matches found, but here are some popular schemes for you.</p>
            )}
          </div>

          {/* Agent Memory */}
          <div className="mt-6 p-4 rounded-lg bg-muted">
            <h3 className="font-semibold text-sm text-foreground mb-2 flex items-center gap-2"><Tag className="h-4 w-4 text-secondary" /> AI Personalization Memory</h3>
            <p className="text-xs text-muted-foreground mb-2">Detected Interests:</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {["Startup Funding", "Agriculture Innovation", "Skill Development"].map(t => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary/10 text-secondary font-medium">{t}</span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Based on your past searches, PolicyAI recommends entrepreneurship and agriculture-related schemes.</p>
          </div>
        </div>
      )}

      {/* Opportunity Scanner */}
      <div className="bg-card rounded-xl shadow-card p-6 border-l-4 border-secondary animate-fade-in">
        <div className="flex items-center gap-2 mb-3">
          <Radar className="h-5 w-5 text-secondary" />
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary/10 text-secondary">New Opportunity Detected</span>
        </div>
        <h3 className="font-bold text-foreground">AgriTech Innovation Grant Program</h3>
        <p className="text-sm text-muted-foreground mt-1"><span className="font-medium text-foreground">Benefit:</span> Government funding for agriculture technology startups.</p>
        <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Eligibility:</span> Student founders building AgriTech solutions.</p>
        <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">AI Insight:</span> This scheme matches your interest in agriculture entrepreneurship.</p>
        <button className="mt-3 px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
          View Opportunity
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.length > 0 ? (
          stats.map((s) => <StatCard key={s.label} {...s} />)
        ) : (
          [1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-muted animate-pulse rounded-xl" />)
        )}
      </div>

      {/* Scheme Recommendations */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Scheme Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.length > 0 ? (
            recommendations.map((s) => (
              <SchemeCard 
                key={s.name} 
                title={s.name} 
                category={s.category} 
                eligibility={s.eligibility} 
                benefit={s.benefits} 
                sdg={s.category} 
                applyLink={s.apply_link}
              />
            ))
          ) : (
            [1, 2, 3].map(i => <div key={i} className="h-48 bg-muted animate-pulse rounded-xl" />)
          )}
        </div>
      </div>
    </div>
  );
}

