import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  HelpCircle,
  Book,
  MessageCircle,
  Phone,
  FileText,
  Video,
  Search,
  Users,
} from "lucide-react";

const Help = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Help & Support
            </h1>
            <p className="text-muted-foreground">
              Find answers to your questions, access documentation, and get
              support for the RCTS system.
            </p>
          </div>

          {/* Help Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Book className="h-8 w-8 text-treasury-navy" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">User Guide</h3>
              <p className="text-sm text-muted-foreground">
                Step-by-step tutorials and guides
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Video className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Video Tutorials
              </h3>
              <p className="text-sm text-muted-foreground">
                Visual guides and walkthroughs
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <MessageCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">FAQ</h3>
              <p className="text-sm text-muted-foreground">
                Frequently asked questions
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Phone className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Contact Support
              </h3>
              <p className="text-sm text-muted-foreground">
                Get help from our support team
              </p>
            </div>
          </div>

          {/* Search Help */}
          <div className="mb-8">
            <div className="rounded-lg border p-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search help topics, tutorials, or FAQs..."
                      className="w-full rounded-md border border-input bg-background pl-10 pr-4 py-2 text-sm"
                    />
                  </div>
                </div>
                <button className="rounded-md bg-treasury-navy px-6 py-2 text-sm font-medium text-treasury-gold hover:bg-treasury-navy/90">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Popular Topics */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Popular Help Topics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">
                  Getting Started
                </h3>
                <div className="space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    How to log in to the system
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Understanding the dashboard
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Setting up your profile
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Navigating between modules
                  </a>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">
                  Collection Management
                </h3>
                <div className="space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Recording RPT collections
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Processing business tax payments
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Managing market stall rentals
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Issuing official receipts
                  </a>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">
                  Digital Payments
                </h3>
                <div className="space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Setting up GCash integration
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Processing PayMaya payments
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Generating payment references
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Troubleshooting payment issues
                  </a>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">
                  Reports & Compliance
                </h3>
                <div className="space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Generating COA-compliant reports
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Understanding cash flow statements
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Delinquency management
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                  >
                    Audit preparation
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Contact Support
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <MessageCircle className="h-8 w-8 text-treasury-navy" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Live Chat
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Get instant help from our support team
                </p>
                <button className="w-full rounded-md bg-treasury-navy px-4 py-2 text-sm font-medium text-treasury-gold hover:bg-treasury-navy/90">
                  Start Chat
                </button>
              </div>
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <Phone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Phone Support
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Call us for urgent assistance
                </p>
                <p className="text-sm font-mono text-foreground">
                  +63 917 123 4567
                </p>
              </div>
              <div className="rounded-lg border p-4 text-center">
                <div className="flex justify-center mb-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Submit Ticket
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Report issues or request features
                </p>
                <button className="w-full rounded-md border border-input px-4 py-2 text-sm hover:bg-secondary">
                  Create Ticket
                </button>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              System Status
            </h2>
            <div className="rounded-lg border p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-success"></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      RCTS Core System
                    </p>
                    <p className="text-xs text-muted-foreground">Operational</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-success"></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Payment Gateways
                    </p>
                    <p className="text-xs text-muted-foreground">All online</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-success"></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Database
                    </p>
                    <p className="text-xs text-muted-foreground">Healthy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-warning"></div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Backup System
                    </p>
                    <p className="text-xs text-muted-foreground">Maintenance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Help;
