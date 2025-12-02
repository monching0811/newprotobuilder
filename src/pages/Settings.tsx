import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import {
  Settings,
  User,
  Shield,
  Bell,
  Database,
  Key,
  Palette,
  Globe,
} from "lucide-react";

const SettingsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64 transition-all duration-300">
        <Header />

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              System Settings
            </h1>
            <p className="text-muted-foreground">
              Configure system preferences, user management, security settings,
              and application behavior.
            </p>
          </div>

          {/* Settings Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <User className="h-8 w-8 text-treasury-navy" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                User Management
              </h3>
              <p className="text-sm text-muted-foreground">
                Manage users, roles, and permissions
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Security</h3>
              <p className="text-sm text-muted-foreground">
                Password policies and access control
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Bell className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Notifications
              </h3>
              <p className="text-sm text-muted-foreground">
                Alert preferences and communication
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center hover:border-treasury-gold/30 hover:bg-secondary/30 transition-all cursor-pointer">
              <div className="flex justify-center mb-3">
                <Database className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                Data Management
              </h3>
              <p className="text-sm text-muted-foreground">
                Backup, restore, and data policies
              </p>
            </div>
          </div>

          {/* System Information */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              System Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold text-foreground mb-3">
                    Application Version
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        RCTS Version:
                      </span>
                      <span className="font-mono">v2.1.4</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Last Updated:
                      </span>
                      <span>December 2, 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Database:</span>
                      <span>MySQL 8.0.34</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold text-foreground mb-3">
                    System Resources
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Storage Used:
                      </span>
                      <span>4.2 GB / 10 GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Active Users:
                      </span>
                      <span>1 (Barangay Treasurer)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Uptime:</span>
                      <span>99.8%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold text-foreground mb-3">
                    API Integrations
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">GCash Payment Gateway</span>
                      <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                        Connected
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">PayMaya Integration</span>
                      <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                        Connected
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">COA Reporting API</span>
                      <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                        Connected
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">BLGF Data Sync</span>
                      <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full">
                        Syncing
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border p-4">
                  <h3 className="font-semibold text-foreground mb-3">
                    Recent Activity
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• System backup completed - 2 hours ago</p>
                    <p>• User login from IP 192.168.1.100 - 4 hours ago</p>
                    <p>• Database optimization completed - 1 day ago</p>
                    <p>• Security scan passed - 2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              System Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ModuleCard
                title="System Backup"
                description="Create full system backup"
                icon={Database}
                status="active"
                delay={200}
              />
              <ModuleCard
                title="Security Audit"
                description="Run security assessment"
                icon={Shield}
                status="active"
                delay={250}
              />
              <ModuleCard
                title="Update System"
                description="Check for and install updates"
                icon={Settings}
                status="active"
                delay={300}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
