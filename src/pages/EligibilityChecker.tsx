import { useState, useEffect } from "react";
import { CheckCircle, Award, ArrowRight } from "lucide-react";
import { getUserProfile } from "@/lib/auth";

export default function EligibilityChecker() {
  const profile = getUserProfile();
  
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    occupation: profile?.occupation || "",
    sector: profile?.sector_interest || "",
    income: profile?.annual_income || "",
    location: profile?.state || "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name,
        occupation: profile.occupation,
        sector: profile.sector_interest,
        income: profile.annual_income,
        location: profile.state,
      });
    }
  }, []);

  const [eligibleSchemes, setEligibleSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setSubmitted(true);
    try {
      const response = await fetch("http://localhost:8000/check-eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setEligibleSchemes(data.eligible_schemes);
    } catch (error) {
      console.error("Error checking eligibility:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-xl font-bold text-foreground">Eligibility Checker</h1>
      <p className="text-sm text-muted-foreground">Fill in your details to discover schemes you are eligible for.</p>
      <div className="bg-card rounded-xl shadow-card p-6 space-y-4">
        {[
          { label: "Name", key: "name" },
          { label: "Occupation", key: "occupation" },
          { label: "Sector of Interest", key: "sector" },
          { label: "Annual Income", key: "income" },
          { label: "Location", key: "location" }
        ].map((field) => (
          <div key={field.label}>
            <label className="text-sm font-medium text-foreground block mb-1">{field.label}</label>
            <input
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              className="w-full h-10 rounded-lg bg-muted px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              value={formData[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
            />
          </div>
        ))}
        <button onClick={handleCheck} disabled={loading} className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition flex items-center justify-center gap-2">
          <CheckCircle className="h-4 w-4" /> {loading ? "Checking..." : "Check Eligible Schemes"}
        </button>
      </div>

      {submitted && (
        <div className="bg-card rounded-xl shadow-card p-6 animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="h-5 w-5 text-secondary" />
            <h2 className="font-semibold text-foreground">
              {loading ? "Analyzing your eligibility..." : `We found ${eligibleSchemes.length} potential schemes for you.`}
            </h2>
          </div>
          {!loading && eligibleSchemes.map((s) => (
            <div key={s.name} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">{s.name}</span>
                  <span className="text-xs text-muted-foreground">{s.benefits}</span>
                </div>
              </div>
              <button className="text-xs text-primary font-medium flex items-center gap-1">View <ArrowRight className="h-3 w-3" /></button>
            </div>
          ))}
          {!loading && eligibleSchemes.length === 0 && (
            <p className="text-sm text-muted-foreground">No specific matches found. Try broadening your sector or occupation.</p>
          )}
        </div>
      )}
    </div>
  );
}
