import { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { SchemeCard } from "@/components/SchemeCard";

export default function PolicySearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPolicies();
  }, [selectedSector]);

  const fetchPolicies = async () => {
    setLoading(true);
    try {
      const url = `http://localhost:8000/policies${selectedSector !== "All" ? `?category=${selectedSector}` : ""}`;
      const response = await fetch(url);
      const data = await response.json();
      setPolicies(data);
    } catch (error) {
      console.error("Error fetching policies:", error);
    } finally {
      setLoading(false);
    }
  };

  const sectors = ["All", "Agriculture", "Entrepreneurship", "Small Business", "Education", "Healthcare", "Technology", "Financial Inclusion", "Housing", "Women Welfare", "Pension", "Employment", "Digital Governance", "Savings", "Energy", "Sanitation", "Infrastructure", "Insurance", "Livelihood", "Food Security", "Water Management"];

  const filtered = policies.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-bold text-foreground">Policy Search</h1>
      <div className="bg-card rounded-xl shadow-card p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search policies by name, sector, or keyword..."
            className="w-full h-10 rounded-lg bg-muted pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {sectors.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSector(s)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition ${selectedSector === s ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="col-span-full text-center py-12">Loading policies...</p>
        ) : (
          filtered.map((s) => (
            <SchemeCard
              key={s.name}
              title={s.name}
              category={s.category}
              eligibility={s.eligibility}
              benefit={s.benefits}
              sdg={s.category} // Using category as a fallback for SDG
            />
          ))
        )}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No policies found matching your criteria.</p>
      )}
    </div>
  );
}
