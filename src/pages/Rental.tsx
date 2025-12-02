import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  Store,
  TrendingUp,
  Receipt,
  Users,
  FileText,
  Calendar,
  DollarSign,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

const Rental = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Market Stall Rental and Billing
            </h1>
            <p className="text-muted-foreground">
              Management of recurring revenue from Barangay economic activities
              including market stalls, facilities, and equipment rentals.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Monthly Rentals"
              value="₱32,000"
              change="+12.8% from last month"
              changeType="positive"
              icon={DollarSign}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Active Stalls"
              value="24"
              change="Occupied units"
              changeType="neutral"
              icon={Store}
              delay={50}
            />
            <KPICard
              title="Delinquent Accounts"
              value="3"
              change="Need follow-up"
              changeType="negative"
              icon={AlertTriangle}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Collection Rate"
              value="87.5%"
              change="+3.2% efficiency"
              changeType="positive"
              icon={TrendingUp}
              delay={150}
            />
          </div>

          {/* Module Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Module Overview
              </h2>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  This module handles the recurring revenue generated from the
                  Barangay's economic activities, such as renting out spaces in
                  a small public market, a water refilling station, or a
                  multi-purpose hall.
                </p>
                <p>
                  <strong>Key Functions:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Automated billing generation for monthly rentals</li>
                  <li>Real-time collection tracking and payment application</li>
                  <li>Delinquency monitoring and automated demand letters</li>
                  <li>Occupancy and tenancy tracking</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Operational Flow
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Billing Generation
                    </p>
                    <p className="text-sm text-muted-foreground">
                      System generates monthly Statement of Account
                      automatically
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Collection Tracking
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Treasurer applies payments and issues Official Receipts
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Delinquency Monitoring
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Overdue accounts flagged and demand letters generated
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ModuleCard
                title="Generate Bills"
                description="Create monthly rental statements"
                icon={FileText}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Record Payment"
                description="Apply rental payments and issue ORs"
                icon={DollarSign}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Delinquency Report"
                description="View overdue accounts and send notices"
                icon={AlertTriangle}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Stall Status Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Market Stall Status
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-success"></div>
                  <span className="text-sm font-medium">Occupied (24)</span>
                </div>
                <p className="text-2xl font-bold text-success">24</p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-muted"></div>
                  <span className="text-sm font-medium">Vacant (6)</span>
                </div>
                <p className="text-2xl font-bold text-muted-foreground">6</p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-warning"></div>
                  <span className="text-sm font-medium">Delinquent (3)</span>
                </div>
                <p className="text-2xl font-bold text-warning">3</p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-destructive"></div>
                  <span className="text-sm font-medium">Maintenance (1)</span>
                </div>
                <p className="text-2xl font-bold text-destructive">1</p>
              </div>
            </div>
          </div>

          {/* Recent Rental Transactions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Rental Transactions
            </h2>
            <div className="space-y-3">
              {[
                {
                  tenant: "Gales, Cheryl - Stall #12",
                  amount: "₱1,500.00",
                  date: "Today, 2:45 PM",
                  or: "OR-2024-001542",
                  status: "paid",
                },
                {
                  tenant: "De Vega, Tristan - Stall #08",
                  amount: "₱1,500.00",
                  date: "Today, 11:30 AM",
                  or: "OR-2024-001541",
                  status: "paid",
                },
                {
                  tenant: "Lipoco, Michelle - Stall #15",
                  amount: "₱1,200.00",
                  date: "Yesterday",
                  or: "OR-2024-001540",
                  status: "paid",
                },
                {
                  tenant: "Nicolas, Carlo - Stall #03",
                  amount: "₱1,500.00",
                  date: "Dec 1, 2024",
                  or: "OR-2024-001539",
                  status: "delinquent",
                },
              ].map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <Store className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {transaction.tenant}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{transaction.date}</span>
                        {transaction.or && (
                          <>
                            <span>•</span>
                            <span className="font-mono">{transaction.or}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        transaction.status === "paid"
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {transaction.status}
                    </span>
                    <span className="font-mono font-semibold text-foreground">
                      {transaction.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Rental;
