import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageTransition from "@/components/PageTransition";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import LoadingScreen from "@/components/LoadingScreen";
import CartPanel from "@/components/CartPanel";
import ChatBot from "@/components/ChatBot";
import Index from "./pages/Index.tsx";
import Schools from "./pages/Schools.tsx";
import Students from "./pages/Students.tsx";
import Store from "./pages/Store.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Login from "./pages/Login.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <PageTransition>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Index />} />
              <Route path="/schools" element={<Schools />} />
              <Route path="/students" element={<Students />} />
              <Route path="/store" element={<Store />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
          {/* Global cart panel — slide-in, zero cost when closed */}
          <CartPanel />
          {/* Chatbot — global, zero performance impact when closed */}
          <ChatBot />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LoadingScreen />
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
