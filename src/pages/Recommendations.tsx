import { useState, useEffect } from "react";
import { SchemeCard } from "@/components/SchemeCard";
import { Sparkles, Loader2, Filter } from "lucide-react";
import { getUserProfile, fetchUserProfile } from "@/lib/auth";

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [filteredRecs, setFilteredRecs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(getUserProfile());

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // Sync profile first
        const latestProfile = await fetchUserProfile() || profile;
        setProfile(latestProfile);

        const res = await fetch("http://localhost:8000/policies");
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Server did not return JSON. Is the backend running on port 8000?");
        }

        const data = await res.json();
        setRecommendations(data);
        
        // Initial filtering based on profile
        if (latestProfile) {
          const filtered = data.filter((p: any) => {
            const matchesOccupation = p.eligibility?.toLowerCase().includes(latestProfile.occupation?.toLowerCase()) || 
                                     p.category?.toLowerCase().includes(latestProfile.occupation?.toLowerCase());
            const matchesSector = p.category?.toLowerCase().includes(latestProfile.sector_interest?.toLowerCase());
            const matchesState = p.state?.toLowerCase() === "all" || p.state?.toLowerCase() === latestProfile.state?.toLowerCase();
            
            return matchesOccupation || matchesSector || matchesState;
          });
          setFilteredRecs(filtered.length > 0 ? filtered : data.slice(0, 6));
        } else {
          setFilteredRecs(data.slice(0, 6));
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-secondary" />
            <h1 className="text-xl font-bold text-foreground">Scheme Recommendations</h1>
          </div>
          <p className="text-sm text-muted-foreground">AI-powered recommendations based on your profile and interests.</p>
        </div>
        {profile && (
          <div className="flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-lg border border-secondary/20">
            <Filter className="h-3.5 w-3.5 text-secondary" />
            <span className="text-xs font-medium text-secondary">Filtering for: {profile.occupation} • {profile.sector_interest}</span>
          </div>
        )}
      </div>
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin mb-4 text-primary" />
          <p>Curating personalized recommendations...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecs.map((s) => (
            <SchemeCard 
              key={s.name} 
              title={s.name} 
              category={s.category} 
              eligibility={s.eligibility} 
              benefit={s.benefits} 
              sdg={s.category} 
              applyLink={s.apply_link}
            />
          ))}
        </div>
      )}
    </div>
  );
}


