import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  BarChart3,
  TrendingUp,
  FileText,
  Calendar,
  DollarSign,
  PieChart,
  Download,
  Printer,
  Filter,
} from "lucide-react";

const Reports = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Treasury Dashboard and Reports
            </h1>
            <p className="text-muted-foreground">
              Management and accountability module consolidating data from all
              collection modules into COA-compliant reports.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Total Collections"
              value="₱174,000"
              change="+12.5% from last month"
              changeType="positive"
              icon={DollarSign}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Reports Generated"
              value="47"
              change="This month"
              changeType="neutral"
              icon={FileText}
              delay={50}
            />
            <KPICard
              title="COA Compliance"
              value="98.5%"
              change="Audit ready"
              changeType="positive"
              icon={BarChart3}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Data Accuracy"
              value="99.7%"
              change="+0.3% improvement"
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
                  This is the management and accountability module. It
                  consolidates all data from the other modules (RPT, Business
                  Tax, Market Rental, and Digital Payments) into accessible
                  reports for decision-makers and mandated financial
                  submissions.
                </p>
                <p>
                  <strong>Key Functions:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Automated generation of Cashbook and COA reports</li>
                  <li>Real-time fiscal monitoring and cash management</li>
                  <li>Data-driven decision making for barangay officials</li>
                  <li>Compliance with financial reporting standards</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Report Categories
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Collections and Deposits
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Monthly/quarterly revenue reports
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Cash Flow Summary
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Income and expenditure tracking
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <PieChart className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Revenue Breakdown
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Module-wise collection analysis
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-secondary p-2">
                    <Calendar className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Delinquency Reports
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Overdue accounts and follow-up
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Generate Reports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ModuleCard
                title="Monthly Collection"
                description="Revenue report by module"
                icon={BarChart3}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Cash Flow Statement"
                description="Income and expenditure summary"
                icon={TrendingUp}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="COA Cashbook"
                description="Official accounting record"
                icon={FileText}
                status="active"
                delay={300}
              />
              <ModuleCard
                title="Delinquency Report"
                description="Overdue accounts analysis"
                icon={Calendar}
                status="active"
                delay={350}
              />
            </div>
          </div>

          {/* Report Filters */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Report Filters
            </h2>
            <div className="rounded-lg border p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Date Range
                  </label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option>This Month</option>
                    <option>Last Month</option>
                    <option>Last Quarter</option>
                    <option>This Year</option>
                    <option>Custom Range</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Module
                  </label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option>All Modules</option>
                    <option>RPT Collection</option>
                    <option>Business Tax</option>
                    <option>Market Rental</option>
                    <option>Digital Payments</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Status
                  </label>
                  <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option>All Status</option>
                    <option>Completed</option>
                    <option>Pending</option>
                    <option>Overdue</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full flex items-center justify-center gap-2 rounded-md bg-treasury-navy px-4 py-2 text-sm font-medium text-treasury-gold hover:bg-treasury-navy/90">
                    <Filter className="h-4 w-4" />
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Reports */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Reports
            </h2>
            <div className="space-y-3">
              {[
                {
                  name: "Monthly Collection Report - November 2024",
                  type: "Collections",
                  date: "Today, 9:30 AM",
                  size: "2.4 MB",
                  format: "PDF",
                },
                {
                  name: "Cash Flow Summary Q4 2024",
                  type: "Cash Flow",
                  date: "Yesterday",
                  size: "1.8 MB",
                  format: "Excel",
                },
                {
                  name: "COA Cashbook - November 2024",
                  type: "Accounting",
                  date: "Dec 1, 2024",
                  size: "3.2 MB",
                  format: "PDF",
                },
                {
                  name: "Delinquency Analysis Report",
                  type: "Collections",
                  date: "Nov 28, 2024",
                  size: "1.1 MB",
                  format: "PDF",
                },
              ].map((report, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {report.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                        <span>•</span>
                        <span className="font-mono">{report.format}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 rounded-md border px-3 py-1 text-xs hover:bg-secondary">
                      <Download className="h-3 w-3" />
                      Download
                    </button>
                    <button className="flex items-center gap-1 rounded-md border px-3 py-1 text-xs hover:bg-secondary">
                      <Printer className="h-3 w-3" />
                      Print
                    </button>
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

export default Reports;
