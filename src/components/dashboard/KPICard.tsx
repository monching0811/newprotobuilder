import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  variant?: "default" | "gold" | "navy";
  delay?: number;
}

export function KPICard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  variant = "default",
  delay = 0,
}: KPICardProps) {
  const changeColors = {
    positive: "text-success",
    negative: "text-destructive",
    neutral: "text-muted-foreground",
  };

  return (
    <Card
      variant={variant}
      className={cn(
        "animate-slide-up relative overflow-hidden",
        variant === "navy" && "text-primary-foreground"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p
              className={cn(
                "text-sm font-medium",
                variant === "navy" ? "text-primary-foreground/80" : "text-muted-foreground"
              )}
            >
              {title}
            </p>
            <p className="text-3xl font-bold tracking-tight">{value}</p>
            {change && (
              <p
                className={cn(
                  "text-sm font-medium",
                  variant === "navy"
                    ? changeType === "positive"
                      ? "text-treasury-gold"
                      : "text-primary-foreground/70"
                    : changeColors[changeType]
                )}
              >
                {change}
              </p>
            )}
          </div>
          <div
            className={cn(
              "rounded-xl p-3",
              variant === "navy"
                ? "bg-primary-foreground/10"
                : variant === "gold"
                ? "bg-treasury-gold/20"
                : "bg-secondary"
            )}
          >
            <Icon
              className={cn(
                "h-6 w-6",
                variant === "navy"
                  ? "text-treasury-gold"
                  : variant === "gold"
                  ? "text-treasury-gold"
                  : "text-primary"
              )}
            />
          </div>
        </div>
      </CardContent>
      {/* Decorative element */}
      <div
        className={cn(
          "absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-10",
          variant === "navy" ? "bg-treasury-gold" : "bg-primary"
        )}
      />
    </Card>
  );
}
