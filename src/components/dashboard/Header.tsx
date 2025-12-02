import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, Search, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const today = new Date().toLocaleDateString("en-PH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Treasury Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span>{today}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search transactions, taxpayers..."
            className="w-80 pl-10"
          />
        </div>

        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-treasury-gold p-0 text-[10px] text-treasury-navy">
            4
          </Badge>
        </Button>

        <Button variant="gold">
          New Collection
        </Button>
      </div>
    </header>
  );
}
