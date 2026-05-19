import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Bell, Shield, HelpCircle, LogOut, ChevronRight, MapPin, Phone, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#e8e3d7] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/client')}
            className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif text-2xl font-bold">Settings</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || '/vendor-1.jpg'}
              alt=""
              className="w-16 h-16 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-[#1a1a1a] text-lg">{user?.fullName || 'User'}</h3>
              <p className="text-sm text-[#5c5c5c]">{user?.email}</p>
              <span className="inline-block mt-1 bg-[#ff4a1c]/10 text-[#ff4a1c] text-xs font-bold px-2 py-0.5 rounded-full capitalize">
                {user?.role || 'Client'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="flex items-center gap-2 text-sm text-[#5c5c5c]">
              <Phone className="w-4 h-4" />
              <span>{user?.phone || 'Not set'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#5c5c5c]">
              <MapPin className="w-4 h-4" />
              <span>{user?.location || 'Not set'}</span>
            </div>
          </div>
        </motion.div>

        {/* Settings Sections */}
        <div className="space-y-4">
          {/* Account */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="px-5 py-3 border-b border-[#1a1a1a]/5">
              <p className="text-xs font-semibold text-[#5c5c5c] uppercase tracking-wider">Account</p>
            </div>
            {[
              { icon: User, label: 'Edit Profile', action: () => {} },
              { icon: Bell, label: 'Notifications', action: () => {} },
              { icon: Shield, label: 'Privacy & Security', action: () => {} },
            ].map((item, i) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-3 px-5 py-4 hover:bg-[#f5f5f5] transition-colors ${
                  i < 2 ? 'border-b border-[#1a1a1a]/5' : ''
                }`}
              >
                <div className="w-9 h-9 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-[#1a1a1a]" />
                </div>
                <span className="flex-1 text-left text-sm font-medium text-[#1a1a1a]">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#5c5c5c]" />
              </button>
            ))}
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="px-5 py-3 border-b border-[#1a1a1a]/5">
              <p className="text-xs font-semibold text-[#5c5c5c] uppercase tracking-wider">Support</p>
            </div>
            {[
              { icon: HelpCircle, label: 'Help Center', action: () => {} },
              { icon: Mail, label: 'Contact Us', action: () => {} },
            ].map((item, i) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-3 px-5 py-4 hover:bg-[#f5f5f5] transition-colors ${
                  i < 1 ? 'border-b border-[#1a1a1a]/5' : ''
                }`}
              >
                <div className="w-9 h-9 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-[#1a1a1a]" />
                </div>
                <span className="flex-1 text-left text-sm font-medium text-[#1a1a1a]">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#5c5c5c]" />
              </button>
            ))}
          </motion.div>

          {/* Logout */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={handleLogout}
            className="w-full bg-white rounded-2xl p-5 flex items-center gap-3 shadow-sm hover:bg-red-50 transition-colors"
          >
            <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center">
              <LogOut className="w-4 h-4 text-red-500" />
            </div>
            <span className="text-sm font-medium text-red-500">Log Out</span>
          </motion.button>
        </div>

        <p className="text-center text-xs text-[#5c5c5c] mt-8 pb-4">
          FitNaija v1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
