import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Receipt, Building2, Home, CreditCard, Store } from "lucide-react";

interface Transaction {
  id: string;
  type: "rpt" | "business" | "rental" | "digital";
  description: string;
  amount: string;
  date: string;
  status: "completed" | "pending" | "failed";
  orNumber?: string;
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "business",
    description: "Barangay Clearance - De Vega Store",
    amount: "₱250.00",
    date: "Today, 2:45 PM",
    status: "completed",
    orNumber: "OR-2024-001542",
  },
  {
    id: "2",
    type: "rpt",
    description: "RPT Share - Lipoco Property",
    amount: "₱500.00",
    date: "Today, 11:30 AM",
    status: "completed",
    orNumber: "OR-2024-001541",
  },
  {
    id: "3",
    type: "rental",
    description: "Market Stall Rental - Gales, C.",
    amount: "₱1,500.00",
    date: "Yesterday",
    status: "completed",
    orNumber: "OR-2024-001540",
  },
  {
    id: "4",
    type: "digital",
    description: "GCash Payment - Traffic Fine",
    amount: "₱350.00",
    date: "Yesterday",
    status: "pending",
  },
  {
    id: "5",
    type: "business",
    description: "Business Permit Fee - Gugulan",
    amount: "₱500.00",
    date: "Dec 1, 2024",
    status: "completed",
    orNumber: "OR-2024-001539",
  },
];

const typeIcons = {
  rpt: Home,
  business: Building2,
  rental: Store,
  digital: CreditCard,
};

const typeLabels = {
  rpt: "RPT",
  business: "Business",
  rental: "Rental",
  digital: "Digital",
};

const statusColors = {
  completed: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20",
};

export function RecentTransactions() {
  return (
    <Card variant="elevated" className="animate-slide-up" style={{ animationDelay: "400ms" }}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5 text-treasury-gold" />
          Recent Transactions
        </CardTitle>
        <Badge variant="secondary" className="font-mono">
          {transactions.length} records
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.map((transaction, index) => {
            const Icon = typeIcons[transaction.type];
            return (
              <div
                key={transaction.id}
                className={cn(
                  "flex items-center justify-between rounded-lg border p-4 transition-all",
                  "hover:border-treasury-gold/30 hover:bg-secondary/30"
                )}
                style={{ animationDelay: `${500 + index * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-secondary p-2.5">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{transaction.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{transaction.date}</span>
                      {transaction.orNumber && (
                        <>
                          <span>•</span>
                          <span className="font-mono">{transaction.orNumber}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={cn("text-xs", statusColors[transaction.status])}>
                    {transaction.status}
                  </Badge>
                  <span className="min-w-[100px] text-right font-mono font-semibold text-foreground">
                    {transaction.amount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
