import { useState, useEffect } from "react";
import { Globe, Loader2 } from "lucide-react";

export default function SDGImpact() {
  const [sdgs, setSdgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSdgs = async () => {
      try {
        const res = await fetch("http://localhost:8000/sdg-impact");
        if (!res.ok) throw new Error("Failed to fetch SDG data");
        const data = await res.json();
        setSdgs(data);
      } catch (error) {
        console.error("Error fetching SDG data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSdgs();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Globe className="h-5 w-5 text-secondary" />
        <h1 className="text-xl font-bold text-foreground">SDG Impact</h1>
      </div>
      <p className="text-sm text-muted-foreground">Government policies mapped to United Nations Sustainable Development Goals.</p>
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin mb-4 text-primary" />
          <p>Calculating SDG impacts...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sdgs.map((s) => (
            <div key={s.number} className="bg-card rounded-xl shadow-card p-5 hover:shadow-card-hover transition group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {s.number}
                </div>
                <h3 className="font-semibold text-foreground text-sm leading-tight">{s.title}</h3>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-foreground">{s.policies}</span>
                <span className="text-xs text-muted-foreground">policies linked</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full gradient-primary" style={{ width: `${Math.min((s.policies / 100) * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

