import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CollectionProgress } from "@/components/dashboard/CollectionProgress";
import {
  Wallet,
  TrendingUp,
  Receipt,
  Percent,
  Home,
  Building2,
  Store,
  CreditCard,
  BarChart3,
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="pl-64 transition-all duration-300">
        <Header />
        
        <div className="p-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KPICard
              title="Total Collections"
              value="₱174,000"
              change="+12.5% from last month"
              changeType="positive"
              icon={Wallet}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Cash Balance"
              value="₱892,450"
              change="Updated 5 mins ago"
              changeType="neutral"
              icon={TrendingUp}
              delay={50}
            />
            <KPICard
              title="Official Receipts"
              value="1,542"
              change="+89 this week"
              changeType="positive"
              icon={Receipt}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Collection Efficiency"
              value="78.5%"
              change="+3.2% improvement"
              changeType="positive"
              icon={Percent}
              delay={150}
            />
          </div>

          {/* Charts and Actions */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <div className="space-y-6">
              <QuickActions />
              <CollectionProgress />
            </div>
          </div>

          {/* Core Modules */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-foreground">Core Modules</h2>
                <p className="text-sm text-muted-foreground">
                  Access all RCTS collection and management systems
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
              <ModuleCard
                title="Real Property Tax"
                description="Track RPT share remittances from City/Municipal Treasury"
                icon={Home}
                stats={{ label: "This Month", value: "₱45,000" }}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Business Tax & Fees"
                description="Manage Barangay Clearance fees and business regulatory payments"
                icon={Building2}
                stats={{ label: "Pending", value: "3 requests" }}
                status="pending"
                delay={250}
              />
              <ModuleCard
                title="Market Rental"
                description="Handle stall rentals, billing, and delinquency tracking"
                icon={Store}
                stats={{ label: "Active Stalls", value: "24 units" }}
                status="active"
                delay={300}
              />
              <ModuleCard
                title="Digital Payments"
                description="GCash, PayMaya, and bank transfer integration"
                icon={CreditCard}
                stats={{ label: "Today", value: "₱18,500" }}
                status="active"
                delay={350}
              />
              <ModuleCard
                title="Reports & Dashboard"
                description="Generate COA-compliant reports and view analytics"
                icon={BarChart3}
                stats={{ label: "Q4 Reports", value: "Ready" }}
                status="active"
                delay={400}
              />
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="mt-8">
            <RecentTransactions />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
