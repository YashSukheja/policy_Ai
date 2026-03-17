import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  trend?: string;
}

export function StatCard({ icon: Icon, label, value, trend }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl shadow-card p-5 flex items-start gap-4 hover:shadow-card-hover transition-shadow">
      <div className="p-3 rounded-lg gradient-primary">
        <Icon className="h-5 w-5 text-primary-foreground" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        {trend && <p className="text-xs text-secondary mt-1">{trend}</p>}
      </div>
    </div>
  );
}
