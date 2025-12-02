import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  FileText,
  Upload,
  Download,
  Search,
  Folder,
  FileCheck,
  Calendar,
  Shield,
} from "lucide-react";

const Documents = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Document Management
            </h1>
            <p className="text-muted-foreground">
              Secure storage and management of all treasury documents, receipts,
              and official records.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Total Documents"
              value="2,847"
              change="+156 this month"
              changeType="positive"
              icon={FileText}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Official Receipts"
              value="1,542"
              change="Digitally stored"
              changeType="neutral"
              icon={FileCheck}
              delay={50}
            />
            <KPICard
              title="Storage Used"
              value="4.2 GB"
              change="67% capacity"
              changeType="neutral"
              icon={Folder}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Security Level"
              value="AES-256"
              change="Bank-grade encryption"
              changeType="positive"
              icon={Shield}
              delay={150}
            />
          </div>

          {/* Document Categories */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Document Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
                <div className="flex justify-center mb-3">
                  <FileCheck className="h-8 w-8 text-treasury-navy" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Official Receipts
                </h3>
                <p className="text-sm text-muted-foreground">
                  OR documents and payment proofs
                </p>
                <p className="text-lg font-bold text-treasury-navy mt-2">
                  1,542
                </p>
              </div>
              <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
                <div className="flex justify-center mb-3">
                  <FileText className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Tax Records
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tax payment records and assessments
                </p>
                <p className="text-lg font-bold text-green-600 mt-2">892</p>
              </div>
              <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
                <div className="flex justify-center mb-3">
                  <Folder className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Reports</h3>
                <p className="text-sm text-muted-foreground">
                  Generated reports and statements
                </p>
                <p className="text-lg font-bold text-blue-600 mt-2">247</p>
              </div>
              <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
                <div className="flex justify-center mb-3">
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Archives</h3>
                <p className="text-sm text-muted-foreground">
                  Historical documents and backups
                </p>
                <p className="text-lg font-bold text-purple-600 mt-2">166</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Document Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ModuleCard
                title="Upload Documents"
                description="Add new documents to the system"
                icon={Upload}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Search Documents"
                description="Find documents by type, date, or taxpayer"
                icon={Search}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Bulk Download"
                description="Export multiple documents at once"
                icon={Download}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Recent Documents */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Documents
            </h2>
            <div className="space-y-3">
              {[
                {
                  name: "OR-2024-001542.pdf",
                  type: "Official Receipt",
                  taxpayer: "De Vega Sari-Sari Store",
                  size: "245 KB",
                  date: "Today, 2:45 PM",
                },
                {
                  name: "Monthly_Report_November_2024.pdf",
                  type: "Report",
                  taxpayer: "System Generated",
                  size: "1.2 MB",
                  date: "Today, 9:30 AM",
                },
                {
                  name: "Tax_Assessment_Lipoco_Property.pdf",
                  type: "Tax Record",
                  taxpayer: "Lipoco Property",
                  size: "156 KB",
                  date: "Yesterday",
                },
                {
                  name: "COA_Cashbook_November_2024.xlsx",
                  type: "Accounting",
                  taxpayer: "System Generated",
                  size: "3.2 MB",
                  date: "Dec 1, 2024",
                },
              ].map((document, index) => (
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
                        {document.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{document.type}</span>
                        <span>•</span>
                        <span>{document.taxpayer}</span>
                        <span>•</span>
                        <span>{document.size}</span>
                        <span>•</span>
                        <span>{document.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 rounded-md border px-3 py-1 text-xs hover:bg-secondary">
                      <Download className="h-3 w-3" />
                      Download
                    </button>
                    <button className="flex items-center gap-1 rounded-md border px-3 py-1 text-xs hover:bg-secondary">
                      <FileText className="h-3 w-3" />
                      View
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

export default Documents;
