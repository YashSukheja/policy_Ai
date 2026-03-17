import { useState, useEffect } from "react";
import { BookOpen, ExternalLink, Loader2 } from "lucide-react";

export default function Library() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const res = await fetch("http://localhost:8000/policies");
        if (!res.ok) throw new Error("Failed to fetch policies");
        const data = await res.json();
        setPolicies(data);
      } catch (error) {
        console.error("Error fetching policies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPolicies();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <h1 className="text-xl font-bold text-foreground">Policy Library</h1>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin mb-4 text-primary" />
          <p>Loading the policy database...</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  {["Policy Name", "Category", "Description", "Benefits", "Apply"].map((h) => (
                    <th key={h} className="text-left py-3 px-4 font-semibold text-foreground whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {policies.map((p) => (
                  <tr key={p.name} className="border-b border-border last:border-0 hover:bg-muted/30 transition">
                    <td className="py-3 px-4 font-medium text-foreground min-w-[200px]">{p.name}</td>
                    <td className="py-3 px-4 text-muted-foreground whitespace-nowrap">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium">{p.category}</span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground min-w-[300px] max-w-[400px]">
                      <p className="line-clamp-2">{p.description}</p>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground min-w-[200px]">{p.benefits}</td>
                    <td className="py-3 px-4">
                      <a 
                        href={p.apply_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center"
                        title="Apply Now"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

