import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  CreditCard,
  TrendingUp,
  Receipt,
  Smartphone,
  FileText,
  Clock,
  DollarSign,
  BarChart3,
  Shield,
} from "lucide-react";

const Digital = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Digital Payment Integration
            </h1>
            <p className="text-muted-foreground">
              24/7 payment processing through GCash, PayMaya, and authorized
              banks for convenient, secure transactions.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Digital Collections"
              value="₱18,500"
              change="+25.7% from last month"
              changeType="positive"
              icon={DollarSign}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Transactions Today"
              value="23"
              change="Digital payments"
              changeType="neutral"
              icon={CreditCard}
              delay={50}
            />
            <KPICard
              title="Success Rate"
              value="98.5%"
              change="+1.2% reliability"
              changeType="positive"
              icon={TrendingUp}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Avg Processing Time"
              value="2.3s"
              change="Real-time confirmation"
              changeType="positive"
              icon={Clock}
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
                  This module connects the RCTS system to external payment
                  gateways (e.g., GCash, PayMaya, authorized banks) to accept
                  non-cash payments. It is critical for modernizing collection
                  and increasing convenience.
                </p>
                <p>
                  <strong>Key Benefits:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>24/7 payment availability outside office hours</li>
                  <li>Elimination of cash handling risks</li>
                  <li>Improved convenience for taxpayers</li>
                  <li>Reduced manual reconciliation efforts</li>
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
                      Transaction Initiation
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Taxpayer generates Payment Reference Number
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      External Payment
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Taxpayer pays using GCash or other digital wallet
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Real-time Confirmation
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Payment gateway notifies RCTS of successful payment
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-treasury-gold text-xs font-bold text-treasury-navy">
                    4
                  </div>
                  <div>
                    <p className="font-medium text-foreground">System Update</p>
                    <p className="text-sm text-muted-foreground">
                      RCTS records collection and issues Digital OR
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Supported Payment Methods
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <Smartphone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">GCash</h3>
                <p className="text-sm text-muted-foreground">
                  Leading digital wallet in the Philippines
                </p>
                <p className="text-lg font-bold text-green-600 mt-2">₱12,450</p>
                <p className="text-xs text-muted-foreground">
                  Today's collections
                </p>
              </div>
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <Smartphone className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">PayMaya</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive digital payment solution
                </p>
                <p className="text-lg font-bold text-blue-600 mt-2">₱4,850</p>
                <p className="text-xs text-muted-foreground">
                  Today's collections
                </p>
              </div>
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <CreditCard className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Online Banking
                </h3>
                <p className="text-sm text-muted-foreground">
                  Direct bank transfers and online payments
                </p>
                <p className="text-lg font-bold text-purple-600 mt-2">₱1,200</p>
                <p className="text-xs text-muted-foreground">
                  Today's collections
                </p>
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
                title="Generate Payment Link"
                description="Create payment reference numbers"
                icon={FileText}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Transaction History"
                description="View all digital payment records"
                icon={BarChart3}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Security Settings"
                description="Configure payment gateway security"
                icon={Shield}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Recent Digital Transactions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Digital Transactions
            </h2>
            <div className="space-y-3">
              {[
                {
                  taxpayer: "Traffic Fine Payment",
                  method: "GCash",
                  amount: "₱350.00",
                  date: "Today, 2:45 PM",
                  ref: "REF-2024-001542",
                  status: "confirmed",
                },
                {
                  taxpayer: "Barangay Clearance",
                  method: "PayMaya",
                  amount: "₱250.00",
                  date: "Today, 11:30 AM",
                  ref: "REF-2024-001541",
                  status: "confirmed",
                },
                {
                  taxpayer: "Market Stall Rental",
                  method: "GCash",
                  amount: "₱1,500.00",
                  date: "Yesterday",
                  ref: "REF-2024-001540",
                  status: "confirmed",
                },
                {
                  taxpayer: "Business Permit Fee",
                  method: "BDO Online",
                  amount: "₱500.00",
                  date: "Dec 1, 2024",
                  ref: "REF-2024-001539",
                  status: "confirmed",
                },
              ].map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {transaction.taxpayer}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{transaction.method}</span>
                        <span>•</span>
                        <span>{transaction.date}</span>
                        <span>•</span>
                        <span className="font-mono">{transaction.ref}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        transaction.status === "confirmed"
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

export default Digital;
