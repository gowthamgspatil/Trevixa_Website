import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import ProtectedRoute from "@/components/ProtectedRoute";

// Pages - Import all with correct exports
import HomePage from "./pages/HomePage";
import ProductPageProf from "./pages/ProductPageProf";
import HowItWorksPageProf from "./pages/HowItWorksPageProf";
import AboutPageProf from "./pages/AboutPageProf";
import PricingPageProf from "./pages/PricingPageProf";
import PricingPage from "./pages/PricingPage"; // Default export
import PrivacyPage from "./pages/PrivacyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import SecurityPage from "./pages/SecurityPage";
import ContactPage from "./pages/ContactPage";
import WaitlistPage from "./pages/WaitlistPage";
import LoginPageProf from "./pages/LoginPageProf";
import SignupPageProf from "./pages/SignupPageProf";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import DashboardPageProf from "./pages/DashboardPageProf";
import NotFound from "./pages/NotFound";

// Query Client Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AuthProvider>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/product" element={<ProductPageProf />} />
                <Route path="/how-it-works" element={<HowItWorksPageProf />} />
                <Route path="/about" element={<AboutPageProf />} />
                <Route path="/pricing" element={<PricingPageProf />} />
                <Route path="/pricing-new" element={<PricingPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsOfServicePage />} />
                <Route path="/security" element={<SecurityPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/waitlist" element={<WaitlistPage />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<LoginPageProf />} />
                <Route path="/signup" element={<SignupPageProf />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                
                {/* Protected Routes */}
                <Route 
                  path="/dashboard" 
                  element={<ProtectedRoute><DashboardPageProf /></ProtectedRoute>} 
                />
                
                {/* Error Routes */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
