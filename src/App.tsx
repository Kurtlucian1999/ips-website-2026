import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import OilEnergy from "./pages/OilEnergy";
import MiningMinerals from "./pages/MiningMinerals";
import Semiconductor from "./pages/Semiconductor";
import LifeSciences from "./pages/LifeSciences";
import WhatWeDo from "./pages/WhatWeDo";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/industries/oil-energy" element={<OilEnergy />} />
          <Route path="/industries/mining-minerals" element={<MiningMinerals />} />
          <Route path="/industries/semiconductor" element={<Semiconductor />} />
          <Route path="/industries/life-sciences" element={<LifeSciences />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
