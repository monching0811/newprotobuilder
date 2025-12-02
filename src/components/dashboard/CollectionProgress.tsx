import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target } from "lucide-react";

const targets = [
  {
    name: "Real Property Tax",
    current: 45000,
    target: 80000,
    color: "bg-primary",
  },
  {
    name: "Business Tax & Fees",
    current: 78500,
    target: 100000,
    color: "bg-treasury-navy-light",
  },
  {
    name: "Market Rentals",
    current: 32000,
    target: 45000,
    color: "bg-info",
  },
  {
    name: "Digital Payments",
    current: 18500,
    target: 25000,
    color: "bg-treasury-gold",
  },
];

export function CollectionProgress() {
  return (
    <Card variant="elevated" className="animate-slide-up" style={{ animationDelay: "350ms" }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-treasury-gold" />
          Collection Targets
        </CardTitle>
        <p className="text-sm text-muted-foreground">Q4 2024 Progress</p>
      </CardHeader>
      <CardContent className="space-y-5">
        {targets.map((item) => {
          const percentage = Math.round((item.current / item.target) * 100);
          return (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{item.name}</span>
                <span className="font-mono text-muted-foreground">
                  {percentage}%
                </span>
              </div>
              <div className="relative">
                <Progress value={percentage} className="h-2" />
                <div
                  className={`absolute left-0 top-0 h-2 rounded-full ${item.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₱{item.current.toLocaleString()}</span>
                <span>Target: ₱{item.target.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
