import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModuleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  stats?: {
    label: string;
    value: string;
  };
  status?: "active" | "pending" | "inactive";
  delay?: number;
}

export function ModuleCard({
  title,
  description,
  icon: Icon,
  stats,
  status = "active",
  delay = 0,
}: ModuleCardProps) {
  const statusColors = {
    active: "bg-success",
    pending: "bg-warning",
    inactive: "bg-muted-foreground",
  };

  return (
    <Card
      variant="elevated"
      className="animate-slide-up group cursor-pointer hover:border-treasury-gold/30"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "rounded-xl bg-secondary p-3 transition-colors duration-300",
              "group-hover:bg-treasury-gold/20"
            )}
          >
            <Icon className="h-6 w-6 text-primary group-hover:text-treasury-gold transition-colors" />
          </div>
          <div className="flex items-center gap-2">
            <div className={cn("h-2 w-2 rounded-full", statusColors[status])} />
            <span className="text-xs font-medium text-muted-foreground capitalize">
              {status}
            </span>
          </div>
        </div>
        <CardTitle className="mt-4 text-lg">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {stats && (
          <div className="mb-4 rounded-lg bg-secondary/50 p-3">
            <p className="text-xs font-medium text-muted-foreground">{stats.label}</p>
            <p className="text-lg font-bold text-foreground">{stats.value}</p>
          </div>
        )}
        <Button
          variant="ghost"
          className="w-full justify-between text-primary hover:text-treasury-gold hover:bg-treasury-gold/10"
        >
          Open Module
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
