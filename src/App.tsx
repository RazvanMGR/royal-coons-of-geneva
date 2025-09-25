import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import Index from "./pages/Index";
import ChatonsDisponibles from "./pages/ChatonsDisponibles";
import PorteesPrecedentes from "./pages/PorteesPrecedentes";
import Actualites from "./pages/Actualites";
import Femelles from "./pages/Femelles";
import Males from "./pages/Males";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/chatons-disponibles" element={<ChatonsDisponibles />} />
            <Route path="/portees-precedentes" element={<PorteesPrecedentes />} />
            <Route path="/actualites" element={<Actualites />} />
            <Route path="/femelles" element={<Femelles />} />
            <Route path="/males" element={<Males />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
