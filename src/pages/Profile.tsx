import { useState, useEffect } from "react";
import { User, BookmarkCheck, Clock, Edit3, Save, X } from "lucide-react";
import { getUserProfile, saveUserProfileLocal, UserProfile, getAuthToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const occupationOptions = ["Farmer", "Student", "Entrepreneur", "Business Owner", "Job Seeker", "Worker", "Self Employed"];
const sectorOptions = ["Agriculture", "Startup", "Healthcare", "Education", "Technology", "MSME", "Women Empowerment"];
const stateOptions = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir"
];
const incomeOptions = ["Below 2.5 lakh", "2.5 lakh - 5 lakh", "5 lakh - 10 lakh", "Above 10 lakh"];

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = getAuthToken();
      try {
        const response = await fetch('http://localhost:8000/user-profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
          setFormData(data);
          saveUserProfileLocal(data);
        }
      } catch (error) {
        toast.error("Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    const token = getAuthToken();
    try {
      const response = await fetch('http://localhost:8000/save-profile', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setProfile(data);
        saveUserProfileLocal(data);
        setIsEditing(false);
        toast.success("Profile updated successfully!");
      } else {
        toast.error(data.error || "Update failed");
      }
    } catch (error) {
      toast.error("Could not connect to server");
    }
  };


  const handleCancel = () => {
    setFormData(profile || {});
    setIsEditing(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  if (!profile) return <div className="p-8 text-center">Loading profile...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">User Profile</h1>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="outline" className="flex items-center gap-2">
            <Edit3 className="h-4 w-4" /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleSave} className="gradient-primary flex items-center gap-2">
              <Save className="h-4 w-4" /> Save
            </Button>
            <Button onClick={handleCancel} variant="ghost" className="flex items-center gap-2">
              <X className="h-4 w-4" /> Cancel
            </Button>
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl shadow-card p-6 flex items-center gap-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 gradient-primary opacity-5 rounded-bl-full pointer-events-none" />
        <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg">
          {profile.name?.split(' ').map(n => n[0]).join('') || 'RS'}
        </div>
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-2 max-w-sm">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input 
                id="edit-name" 
                value={formData.name} 
                onChange={(e) => handleChange('name', e.target.value)}
                className="rounded-lg h-9"
              />
            </div>
          ) : (
            <>
              <h2 className="font-bold text-xl text-foreground">{profile.name}</h2>
              <p className="text-sm text-muted-foreground">{profile.occupation} · {profile.sector_interest} Sector</p>
              <p className="text-xs text-muted-foreground mt-1">{profile.state}, India</p>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl shadow-card p-6 space-y-4">
          <h3 className="font-semibold text-foreground border-b border-border pb-2">Information</h3>
          <div className="space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-1">
                  <Label className="text-xs">Age</Label>
                  <Input 
                    type="number" 
                    value={formData.age} 
                    onChange={(e) => handleChange('age', e.target.value)}
                    className="h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Occupation</Label>
                  <Select value={formData.occupation} onValueChange={(val) => handleChange('occupation', val)}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {occupationOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Annual Income</Label>
                  <Select value={formData.annual_income} onValueChange={(val) => handleChange('annual_income', val)}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {incomeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">State</Label>
                  <Select value={formData.state} onValueChange={(val) => handleChange('state', val)}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {stateOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Age</span>
                  <span className="text-sm font-medium">{profile.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Occupation</span>
                  <span className="text-sm font-medium">{profile.occupation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Income Range</span>
                  <span className="text-sm font-medium">{profile.annual_income}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">State</span>
                  <span className="text-sm font-medium">{profile.state}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-xl shadow-card p-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><BookmarkCheck className="h-4 w-4 text-secondary" /> Saved Policies</h3>
            <div className="space-y-2">
              {["Startup India Seed Fund", "PM Mudra Loan Scheme", "PM Kisan Samman Nidhi"].map((p) => (
                <div key={p} className="p-3 bg-muted/50 rounded-lg text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer border border-border/50">
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-card p-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Recent Activity</h3>
            <div className="space-y-3">
              {[
                "Searched for 'agriculture startups'",
                "Checked eligibility for PM Mudra",
                "Updated profile information",
              ].map((s, i) => (
                <div key={i} className="flex gap-3 text-xs text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

