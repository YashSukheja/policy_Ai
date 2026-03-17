
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveUserProfileLocal, getAuthToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, UserCheck } from "lucide-react";
import { toast } from "sonner";

const occupationOptions = ["Farmer", "Student", "Entrepreneur", "Business Owner", "Job Seeker", "Worker", "Self Employed"];
const sectorOptions = ["Agriculture", "Startup", "Healthcare", "Education", "Technology", "MSME", "Women Empowerment"];
const stateOptions = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", 
  "Lakshadweep", "Puducherry"
];
const incomeOptions = ["Below 2.5 lakh", "2.5 lakh - 5 lakh", "5 lakh - 10 lakh", "Above 10 lakh"];

export default function Onboarding() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    occupation: "",
    annual_income: "",
    state: "",
    sector_interest: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, age, occupation, annual_income, state, sector_interest } = formData;
    
    if (!name || !age || !occupation || !annual_income || !state || !sector_interest) {
      toast.error("Please fill in all profile fields");
      return;
    }

    setLoading(true);
    try {
      const token = getAuthToken();
      const response = await fetch('http://localhost:8000/save-profile', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          age: parseInt(age),
          occupation,
          annual_income,
          state,
          sector_interest
        })
      });
      const data = await response.json();

      if (response.ok) {
        saveUserProfileLocal(data);
        toast.success("Profile saved successfully!");
        navigate("/");
      } else {
        toast.error(data.error || "Failed to save profile");
      }
    } catch (error) { 
      toast.error("Could not connect to server");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full gradient-hero opacity-10 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />

      <div className="w-full max-w-2xl z-10 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl gradient-secondary flex items-center justify-center mb-4 shadow-lg shadow-secondary/20">
            <UserCheck className="w-10 h-10 text-secondary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground text-center">Complete Your Profile</h1>
          <p className="text-muted-foreground mt-2 text-center">We'll use this information to personalize your policy recommendations</p>
        </div>

        <Card className="border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle>Onboarding Information</CardTitle>
            <CardDescription>Tell us about yourself for AI-powered suggestions</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="27"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Occupation</Label>
                <Select onValueChange={(val) => handleSelectChange("occupation", val)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Occupation" />
                  </SelectTrigger>
                  <SelectContent>
                    {occupationOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Annual Income</Label>
                <Select onValueChange={(val) => handleSelectChange("annual_income", val)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Income Range" />
                  </SelectTrigger>
                  <SelectContent>
                    {incomeOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>State</Label>
                <Select onValueChange={(val) => handleSelectChange("state", val)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent>
                    {stateOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Sector of Interest</Label>
                <Select onValueChange={(val) => handleSelectChange("sector_interest", val)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Sector" />
                  </SelectTrigger>
                  <SelectContent>
                    {sectorOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-4">
              <Button 
                type="submit" 
                className="w-full h-11 rounded-xl gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                disabled={loading}
              >
                {loading ? "Saving Profile..." : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Finalize Onboarding
                  </span>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
