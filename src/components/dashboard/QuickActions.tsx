import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Receipt,
  FileText,
  CreditCard,
  UserPlus,
  Download,
  Printer,
  Zap,
} from "lucide-react";

const actions = [
  {
    label: "New Collection",
    icon: Receipt,
    variant: "gold" as const,
  },
  {
    label: "Issue OR",
    icon: FileText,
    variant: "default" as const,
  },
  {
    label: "Record Payment",
    icon: CreditCard,
    variant: "default" as const,
  },
  {
    label: "Add Taxpayer",
    icon: UserPlus,
    variant: "default" as const,
  },
  {
    label: "Export Report",
    icon: Download,
    variant: "outline" as const,
  },
  {
    label: "Print Statement",
    icon: Printer,
    variant: "outline" as const,
  },
];

export function QuickActions() {
  return (
    <Card variant="elevated" className="animate-slide-up" style={{ animationDelay: "200ms" }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-treasury-gold" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant={action.variant}
              className="h-auto flex-col gap-2 py-4"
            >
              <action.icon className="h-5 w-5" />
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
