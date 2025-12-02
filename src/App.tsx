import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AdminRoute } from "@/components/AdminRoute";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import Sobre from "./pages/Sobre";
import Blog from "./pages/Blog";
import Planos from "./pages/Planos";
import Contato from "./pages/Contato";
import Auth from "./pages/Auth";
import Referral from "./pages/Referral";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Invoices from "./pages/Invoices";
import NotFound from "./pages/NotFound";
import FotografiaProfissionalVendas from "./pages/blog/FotografiaProfissionalVendas";
import PoderCoresFotografia from "./pages/blog/PoderCoresFotografia";
import IluminacaoPerfeita from "./pages/blog/IluminacaoPerfeita";
import MenuDigitalDelivery from "./pages/blog/MenuDigitalDelivery";
import InstagramParaRestaurantes from "./pages/blog/InstagramParaRestaurantes";
import AngulosFotografiaAlimentos from "./pages/blog/AngulosFotografiaAlimentos";
import ComposicaoFotografiaGastronomica from "./pages/blog/ComposicaoFotografiaGastronomica";
import GoogleMeuNegocioRestaurantes from "./pages/blog/GoogleMeuNegocioRestaurantes";
import PropsAcessoriosFotografia from "./pages/blog/PropsAcessoriosFotografia";
import SEORestaurantes from "./pages/blog/SEORestaurantes";
import Catalogo from "./pages/Catalogo";
import Instalar from "./pages/Instalar";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/fotografia-profissional-vendas" element={<FotografiaProfissionalVendas />} />
              <Route path="/blog/poder-cores-fotografia" element={<PoderCoresFotografia />} />
              <Route path="/blog/iluminacao-perfeita" element={<IluminacaoPerfeita />} />
              <Route path="/blog/menu-digital-delivery" element={<MenuDigitalDelivery />} />
              <Route path="/blog/instagram-para-restaurantes" element={<InstagramParaRestaurantes />} />
              <Route path="/blog/angulos-fotografia-alimentos" element={<AngulosFotografiaAlimentos />} />
              <Route path="/blog/composicao-fotografia-gastronomica" element={<ComposicaoFotografiaGastronomica />} />
              <Route path="/blog/google-meu-negocio-restaurantes" element={<GoogleMeuNegocioRestaurantes />} />
              <Route path="/blog/props-acessorios-fotografia" element={<PropsAcessoriosFotografia />} />
              <Route path="/blog/seo-restaurantes" element={<SEORestaurantes />} />
              <Route path="/planos" element={<Planos />} />
              <Route path="/catalogo" element={<Catalogo />} />
              <Route path="/instalar" element={<Instalar />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/referral/:code" element={<Referral />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/perfil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/faturas" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
              <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
