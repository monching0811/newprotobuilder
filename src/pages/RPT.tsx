import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  Home,
  TrendingUp,
  Receipt,
  Users,
  FileText,
  Calendar,
  DollarSign,
  BarChart3,
} from "lucide-react";

const RPT = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Real Property Tax Collection System
            </h1>
            <p className="text-muted-foreground">
              Administration and collection of the Barangay's share of Real
              Property Tax (RPT) from City/Municipal Treasury remittances.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Monthly RPT Share"
              value="₱45,000"
              change="+8.2% from last month"
              changeType="positive"
              icon={DollarSign}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Active Taxpayers"
              value="1,247"
              change="RPT contributors"
              changeType="neutral"
              icon={Users}
              delay={50}
            />
            <KPICard
              title="OR Issued"
              value="89"
              change="This month"
              changeType="positive"
              icon={Receipt}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Collection Rate"
              value="94.5%"
              change="+2.1% efficiency"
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
                  This module handles the administration and collection of the
                  Barangay's share of the Real Property Tax (RPT). A Barangay is
                  legally entitled to a portion of the RPT collected by the City
                  or Municipal Treasurer.
                </p>
                <p>
                  <strong>Key Functions:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>RPT Share Data Entry from City/Municipal remittances</li>
                  <li>Automatic recording of revenue and taxpayer credits</li>
                  <li>Real-time reporting and forecasting</li>
                  <li>Taxpayer tracking and cross-referencing</li>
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
                      RPT Share Data Entry
                    </p>
                    <p className="text-sm text-muted-foreground">
                      City/Municipal Accountant remits Barangay's share and
                      sends taxpayer list
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Recording</p>
                    <p className="text-sm text-muted-foreground">
                      System automatically records RPT Share Revenue and credits
                      taxpayer accounts
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Reporting</p>
                    <p className="text-sm text-muted-foreground">
                      Generates reports on revenue earned, linking back to
                      specific remittances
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
                title="Record New Remittance"
                description="Enter City/Municipal RPT share remittance"
                icon={FileText}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Generate RPT Report"
                description="Monthly/Quarterly RPT collection reports"
                icon={BarChart3}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Taxpayer Lookup"
                description="Search and view taxpayer RPT records"
                icon={Users}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Recent RPT Transactions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent RPT Transactions
            </h2>
            <div className="space-y-3">
              {[
                {
                  taxpayer: "Ms. Lipoco Property",
                  amount: "₱500.00",
                  date: "Today, 2:45 PM",
                  or: "OR-2024-001542",
                },
                {
                  taxpayer: "De Vega Residence",
                  amount: "₱750.00",
                  date: "Today, 11:30 AM",
                  or: "OR-2024-001541",
                },
                {
                  taxpayer: "Gales Commercial Lot",
                  amount: "₱1,200.00",
                  date: "Yesterday",
                  or: "OR-2024-001540",
                },
                {
                  taxpayer: "Nicolas Property",
                  amount: "₱600.00",
                  date: "Dec 1, 2024",
                  or: "OR-2024-001539",
                },
              ].map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <Home className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {transaction.taxpayer}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{transaction.date}</span>
                        <span>•</span>
                        <span className="font-mono">{transaction.or}</span>
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-foreground">
                    {transaction.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RPT;
