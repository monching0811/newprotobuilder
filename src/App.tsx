import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import RPT from "./pages/RPT";
import Business from "./pages/Business";
import Rental from "./pages/Rental";
import Digital from "./pages/Digital";
import Reports from "./pages/Reports";
import Taxpayers from "./pages/Taxpayers";
import Documents from "./pages/Documents";
import SettingsPage from "./pages/Settings";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/rpt" element={<RPT />} />
          <Route path="/business" element={<Business />} />
          <Route path="/rental" element={<Rental />} />
          <Route path="/digital" element={<Digital />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/taxpayers" element={<Taxpayers />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<Help />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
