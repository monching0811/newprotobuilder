import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  Building2,
  TrendingUp,
  Receipt,
  Users,
  FileText,
  Calendar,
  DollarSign,
  BarChart3,
  AlertCircle,
} from "lucide-react";

const Business = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Business Tax & Regulatory Fee Payment
            </h1>
            <p className="text-muted-foreground">
              Collection of mandatory Barangay Clearance Fees and local business
              taxes/fees authorized by the Barangay.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Clearance Fees"
              value="₱12,450"
              change="+15.3% from last month"
              changeType="positive"
              icon={DollarSign}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Active Businesses"
              value="89"
              change="Registered taxpayers"
              changeType="neutral"
              icon={Building2}
              delay={50}
            />
            <KPICard
              title="Pending Clearances"
              value="3"
              change="Awaiting payment"
              changeType="neutral"
              icon={AlertCircle}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Collection Rate"
              value="91.2%"
              change="+5.7% efficiency"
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
                  This module manages the collection of mandatory Barangay
                  Clearance Fees and any specific local business taxes/fees the
                  Barangay is authorized to collect (e.g., taxes on peddlers or
                  small retailers).
                </p>
                <p>
                  <strong>Key Functions:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Assessment of regulatory fees for business clearances</li>
                  <li>Integration with Permits & Licensing subsystem</li>
                  <li>Payment processing and Official Receipt issuance</li>
                  <li>Compliance tracking for business permits</li>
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
                      Clearance Request
                    </p>
                    <p className="text-sm text-muted-foreground">
                      P&L subsystem initiates request for Barangay Clearance
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Fee Assessment
                    </p>
                    <p className="text-sm text-muted-foreground">
                      RCTS assesses required fee (e.g., ₱250 for clearance)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Payment & OR</p>
                    <p className="text-sm text-muted-foreground">
                      Taxpayer pays and system issues digital Official Receipt
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    4
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Clearance Release
                    </p>
                    <p className="text-sm text-muted-foreground">
                      P&L subsystem releases clearance upon PAID confirmation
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
                title="Process Clearance"
                description="Handle new Barangay Clearance requests"
                icon={FileText}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Fee Assessment"
                description="Calculate and assess business regulatory fees"
                icon={DollarSign}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Business Registry"
                description="View and manage registered business taxpayers"
                icon={Building2}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Recent Business Transactions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Business Transactions
            </h2>
            <div className="space-y-3">
              {[
                {
                  business: "De Vega Sari-Sari Store",
                  fee: "Barangay Clearance",
                  amount: "₱250.00",
                  date: "Today, 2:45 PM",
                  or: "OR-2024-001542",
                  status: "completed",
                },
                {
                  business: "Lipoco Property Management",
                  fee: "Business Permit Fee",
                  amount: "₱500.00",
                  date: "Today, 11:30 AM",
                  or: "OR-2024-001541",
                  status: "completed",
                },
                {
                  business: "Gales Internet Cafe",
                  fee: "Barangay Clearance",
                  amount: "₱250.00",
                  date: "Yesterday",
                  or: "OR-2024-001540",
                  status: "pending",
                },
                {
                  business: "Nicolas Hardware Store",
                  fee: "Business Permit Renewal",
                  amount: "₱750.00",
                  date: "Dec 1, 2024",
                  or: "OR-2024-001539",
                  status: "completed",
                },
              ].map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {transaction.business}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{transaction.fee}</span>
                        <span>•</span>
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
                        transaction.status === "completed"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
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

export default Business;
