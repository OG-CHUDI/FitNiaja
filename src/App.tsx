import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ClientHome from './pages/ClientHome';
import VendorBrowse from './pages/VendorBrowse';
import VendorProfile from './pages/VendorProfile';
import OrderCreate from './pages/OrderCreate';
import Measurements from './pages/Measurements';
import AIDemo from './pages/AIDemo';
import ClientOrders from './pages/ClientOrders';
import VendorDashboard from './pages/VendorDashboard';
import Chat from './pages/Chat';
import Settings from './pages/Settings';
import VendorOnboarding from './pages/VendorOnboarding';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/role-select" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/onboarding" element={<VendorOnboarding />} />
        <Route path="/client" element={<ClientHome />} />
        <Route path="/browse" element={<VendorBrowse />} />
        <Route path="/vendor/:id" element={<VendorProfile />} />
        <Route path="/order/:vendorId" element={<OrderCreate />} />
        <Route path="/measurements" element={<Measurements />} />
        <Route path="/ai-demo" element={<AIDemo />} />
        <Route path="/orders" element={<ClientOrders />} />
        <Route path="/dashboard" element={<VendorDashboard />} />
        <Route path="/chat/:orderId" element={<Chat />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
