import { Award, ArrowRight, Sparkles, Loader2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SchemeCardProps {
  title: string;
  category: string;
  eligibility: string;
  benefit: string;
  sdg: string;
  applyLink?: string;
}

export function SchemeCard({ title, category, eligibility, benefit, sdg, applyLink }: SchemeCardProps) {
  const [simplifying, setSimplifying] = useState(false);

  const handleSimplify = async () => {
    setSimplifying(true);
    try {
      const res = await fetch("http://localhost:8000/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ policyName: title }),
      });
      const data = await res.json();
      if (data.simplification) {
        toast.success("AI Simplification", {
          description: data.simplification,
          duration: 10000,
        });
      }
    } catch (error) {
      toast.error("Could not simplify policy at this time.");
    } finally {
      setSimplifying(false);
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-card p-5 hover:shadow-card-hover transition-all group">
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Award className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-sm">{title}</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-medium">
            {category}
          </span>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <p className="text-muted-foreground"><span className="font-medium text-foreground">Eligibility:</span> {eligibility}</p>
        <p className="text-muted-foreground"><span className="font-medium text-foreground">Benefit:</span> {benefit}</p>
        <p className="text-muted-foreground"><span className="font-medium text-foreground">SDG Impact:</span> {sdg}</p>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <button className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
            Details <ArrowRight className="h-4 w-4" />
          </button>
          {applyLink && (
            <a 
              href={applyLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-secondary font-medium flex items-center gap-1 hover:underline"
            >
              Apply <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
        <button 
          onClick={handleSimplify}
          disabled={simplifying}
          className="text-xs px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors flex items-center gap-1 font-medium"
        >
          {simplifying ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
          Simplify
        </button>
      </div>
    </div>
  );
}


