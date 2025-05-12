
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { PatientProvider } from "@/contexts/PatientContext";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppLayout } from "@/components/layout/AppLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FingerprintSearch from "./pages/FingerprintSearch";
import PatientRegistration from "./pages/PatientRegistration";
import PatientsList from "./pages/PatientsList";
import PatientDetails from "./pages/PatientDetails";
import Reports from "./pages/Reports";
import MedicalReportDetail from "./pages/MedicalReportDetail";
import CreateMedicalReport from "./pages/CreateMedicalReport";
import Emergency from "./pages/Emergency";
import Settings from "./pages/Settings";
import Database from "./pages/Database";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Auth routes component - redirects to dashboard if already logged in
const AuthRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

// Layout wrapper for protected routes
const ProtectedLayout = ({ children }: { children: React.ReactNode }) => (
  <SidebarProvider>
    <AppLayout>
      {children}
    </AppLayout>
  </SidebarProvider>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <PatientProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route 
                path="/" 
                element={<Navigate to="/login" replace />} 
              />
              <Route 
                path="/login" 
                element={
                  <AuthRoute>
                    <Login />
                  </AuthRoute>
                } 
              />
              
              {/* Protected routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <Dashboard />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              
              {/* Patient routes */}
              <Route 
                path="/patients" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <PatientsList />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patients/:id" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <PatientDetails />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patients/fingerprint" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <FingerprintSearch />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patients/register" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <PatientRegistration />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              
              {/* Reports routes */}
              <Route 
                path="/reports" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <Reports />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/reports/:reportId" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <MedicalReportDetail />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/reports/new" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <CreateMedicalReport />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/reports/new/:patientId" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <CreateMedicalReport />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              
              {/* Emergency route */}
              <Route 
                path="/emergency" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <Emergency />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              
              {/* Admin routes */}
              <Route 
                path="/settings" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <Settings />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/database" 
                element={
                  <ProtectedRoute>
                    <ProtectedLayout>
                      <Database />
                    </ProtectedLayout>
                  </ProtectedRoute>
                } 
              />
              
              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </PatientProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
