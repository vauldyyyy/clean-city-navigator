import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/lib/authContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import PublicPortal from "./pages/PublicPortal";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDrivers from "./pages/admin/AdminDrivers";
import AdminRoutes from "./pages/admin/AdminRoutes";
import AdminBins from "./pages/admin/AdminBins";
import AdminMap from "./pages/admin/AdminMap";
import AdminComplaints from "./pages/admin/AdminComplaints";
import DriverDashboard from "./pages/driver/DriverDashboard";
import DriverRoute from "./pages/driver/DriverRoute";
import DriverMap from "./pages/driver/DriverMap";
import DashboardLayout from "./components/DashboardLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children, allowedRole }: { children: React.ReactNode; allowedRole: 'admin' | 'driver' }) => {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role !== allowedRole) return <Navigate to="/" />;
  return <DashboardLayout>{children}</DashboardLayout>;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/public" element={<PublicPortal />} />

    {/* Admin routes */}
    <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/drivers" element={<ProtectedRoute allowedRole="admin"><AdminDrivers /></ProtectedRoute>} />
    <Route path="/admin/routes" element={<ProtectedRoute allowedRole="admin"><AdminRoutes /></ProtectedRoute>} />
    <Route path="/admin/bins" element={<ProtectedRoute allowedRole="admin"><AdminBins /></ProtectedRoute>} />
    <Route path="/admin/map" element={<ProtectedRoute allowedRole="admin"><AdminMap /></ProtectedRoute>} />
    <Route path="/admin/complaints" element={<ProtectedRoute allowedRole="admin"><AdminComplaints /></ProtectedRoute>} />

    {/* Driver routes */}
    <Route path="/driver" element={<ProtectedRoute allowedRole="driver"><DriverDashboard /></ProtectedRoute>} />
    <Route path="/driver/route" element={<ProtectedRoute allowedRole="driver"><DriverRoute /></ProtectedRoute>} />
    <Route path="/driver/map" element={<ProtectedRoute allowedRole="driver"><DriverMap /></ProtectedRoute>} />

    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
