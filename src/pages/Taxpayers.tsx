import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  Users,
  Search,
  UserPlus,
  Edit,
  FileText,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const Taxpayers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Taxpayer Management
            </h1>
            <p className="text-muted-foreground">
              Centralized database of all taxpayers including RPT, business, and
              market stall tenants.
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
              title="Total Taxpayers"
              value="1,247"
              change="+23 new this month"
              changeType="positive"
              icon={Users}
              variant="navy"
              delay={0}
            />
            <KPICard
              title="Active Records"
              value="1,189"
              change="95.3% active"
              changeType="neutral"
              icon={FileText}
              delay={50}
            />
            <KPICard
              title="Business Owners"
              value="89"
              change="Registered businesses"
              changeType="neutral"
              icon={UserPlus}
              variant="gold"
              delay={100}
            />
            <KPICard
              title="Property Owners"
              value="345"
              change="RPT taxpayers"
              changeType="neutral"
              icon={MapPin}
              delay={150}
            />
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="rounded-lg border p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search taxpayers by name, address, or taxpayer ID..."
                      className="w-full rounded-md border border-input bg-background pl-10 pr-4 py-2 text-sm"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select className="rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option>All Types</option>
                    <option>RPT Taxpayers</option>
                    <option>Business Owners</option>
                    <option>Market Tenants</option>
                  </select>
                  <button className="rounded-md bg-treasury-navy px-4 py-2 text-sm font-medium text-treasury-gold hover:bg-treasury-navy/90">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Taxpayer Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ModuleCard
                title="Add New Taxpayer"
                description="Register new property owner or business"
                icon={UserPlus}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Update Records"
                description="Edit taxpayer information and details"
                icon={Edit}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Generate Lists"
                description="Export taxpayer lists and reports"
                icon={FileText}
                status="active"
                delay={300}
              />
            </div>
          </div>

          {/* Recent Taxpayers */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Taxpayers
            </h2>
            <div className="space-y-3">
              {[
                {
                  name: "De Vega, Tristan",
                  type: "Business Owner",
                  id: "TAX-2024-001247",
                  contact: "+63 917 123 4567",
                  address: "Purok 3, Brgy. Centro",
                },
                {
                  name: "Gales, Cheryl",
                  type: "Market Tenant",
                  id: "TAX-2024-001246",
                  contact: "+63 918 234 5678",
                  address: "Stall #12, Public Market",
                },
                {
                  name: "Lipoco, Michelle Anne",
                  type: "Property Owner",
                  id: "TAX-2024-001245",
                  contact: "+63 919 345 6789",
                  address: "Lot 15, Block 3, Phase 1",
                },
                {
                  name: "Nicolas, Carlo",
                  type: "Business Owner",
                  id: "TAX-2024-001244",
                  contact: "+63 920 456 7890",
                  address: "Purok 5, Brgy. Centro",
                },
              ].map((taxpayer, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4 hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-secondary p-2.5">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {taxpayer.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{taxpayer.type}</span>
                        <span>•</span>
                        <span className="font-mono">{taxpayer.id}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span>{taxpayer.contact}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{taxpayer.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 rounded-md border px-3 py-1 text-xs hover:bg-secondary">
                      <Edit className="h-3 w-3" />
                      Edit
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

export default Taxpayers;
