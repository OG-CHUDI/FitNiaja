import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, ShoppingBag, Star, DollarSign, Package, Clock, CheckCircle, AlertCircle, Users, Eye } from 'lucide-react';
import { ORDERS } from '../data';

const stats = [
  { label: 'Total Orders', value: '24', icon: ShoppingBag, color: 'bg-blue-50 text-blue-600' },
  { label: 'Revenue', value: '₦1.2M', icon: DollarSign, color: 'bg-green-50 text-green-600' },
  { label: 'Rating', value: '4.8', icon: Star, color: 'bg-amber-50 text-amber-600' },
  { label: 'Views', value: '1.4K', icon: Eye, color: 'bg-purple-50 text-purple-600' },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertCircle },
  accepted: { label: 'Accepted', color: 'text-blue-600', bg: 'bg-blue-50', icon: CheckCircle },
  in_progress: { label: 'In Progress', color: 'text-purple-600', bg: 'bg-purple-50', icon: Package },
};

export default function VendorDashboard() {
  const navigate = useNavigate();
  const vendorOrders = ORDERS.filter(o => o.vendorId === 'vendor-1');
  const activeOrders = vendorOrders.filter(o => ['pending', 'accepted', 'in_progress'].includes(o.status));

  return (
    <div className="min-h-screen bg-[#e8e3d7] pb-8">
      {/* Header */}
      <div className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-serif text-2xl font-bold">Vendor Dashboard</h1>
                <p className="text-white/60 text-sm">Adebayo&apos;s Atelier</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-[#ff4a1c] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Verified
              </span>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-3"
              >
                <div className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center mb-2`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-white/50">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { icon: Package, label: 'Portfolio', action: () => {} },
            { icon: DollarSign, label: 'Pricing', action: () => {} },
            { icon: Users, label: 'Reviews', action: () => {} },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-[#f5f5f5] rounded-xl flex items-center justify-center">
                <item.icon className="w-5 h-5 text-[#1a1a1a]" />
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Revenue Chart Placeholder */}
        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#1a1a1a]">Revenue Trend</h3>
            <div className="flex items-center gap-1 text-green-600 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">+24%</span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-32">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="flex-1 bg-[#ff4a1c]/20 rounded-t-sm hover:bg-[#ff4a1c]/40 transition-colors relative group"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white text-xs px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ₦{(h * 1200).toLocaleString()}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-[#5c5c5c]">Jan</span>
            <span className="text-xs text-[#5c5c5c]">Dec</span>
          </div>
        </div>

        {/* Active Orders */}
        <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-4">Active Orders</h2>
        <div className="space-y-4">
          {activeOrders.map((order, i) => {
            const config = statusConfig[order.status];
            const StatusIcon = config?.icon || Clock;
            
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => navigate(`/chat/${order.id}`)}
                className="bg-white rounded-2xl p-5 shadow-sm cursor-pointer hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#f5f5f5] rounded-xl flex items-center justify-center">
                      <span className="font-bold text-[#1a1a1a]">{order.clientName[0]}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1a1a1a]">{order.clothingType} for {order.clientName}</h4>
                      <p className="text-sm text-[#5c5c5c]">{order.fabricType} | {order.fitType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#ff4a1c]">
                      {order.price ? `₦${order.price.toLocaleString()}` : 'Quote'}
                    </p>
                    <div className={`inline-flex items-center gap-1 ${config?.bg} ${config?.color} text-xs px-2 py-0.5 rounded-full mt-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {config?.label}
                    </div>
                  </div>
                </div>
                {order.specialInstructions && (
                  <p className="text-sm text-[#5c5c5c] mt-3 bg-[#f5f5f5] rounded-lg p-3">
                    &ldquo;{order.specialInstructions}&rdquo;
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {activeOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <Package className="w-10 h-10 text-[#5c5c5c] mx-auto mb-3" />
            <p className="text-[#5c5c5c]">No active orders</p>
          </div>
        )}
      </div>
    </div>
  );
}
