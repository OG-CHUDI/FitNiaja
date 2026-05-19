import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Clock, Package, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { ORDERS } from '../data';
import BottomNav from '../components/BottomNav';

const TABS = ['All', 'Active', 'Completed'] as const;

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertCircle },
  accepted: { label: 'Accepted', color: 'text-blue-600', bg: 'bg-blue-50', icon: CheckCircle },
  in_progress: { label: 'In Progress', color: 'text-purple-600', bg: 'bg-purple-50', icon: Package },
  ready: { label: 'Ready', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  delivered: { label: 'Delivered', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'text-red-600', bg: 'bg-red-50', icon: XCircle },
};

export default function ClientOrders() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('All');

  const myOrders = ORDERS.filter(o => o.clientId === 'client-1');
  
  const filteredOrders = myOrders.filter(order => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Active') return ['pending', 'accepted', 'in_progress'].includes(order.status);
    return ['ready', 'delivered'].includes(order.status);
  });

  return (
    <div className="min-h-screen bg-[#e8e3d7] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate('/client')}
              className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-2xl font-bold">My Orders</h1>
          </div>
          
          <div className="flex gap-1 bg-white/50 rounded-xl p-1">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab ? 'bg-[#1a1a1a] text-white' : 'text-[#5c5c5c] hover:text-[#1a1a1a]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6">
        <div className="space-y-4">
          {filteredOrders.map((order, i) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;
            
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden">
                        <img
                          src={order.inspirationImages[0] || '/portfolio-1.jpg'}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1a1a1a]">{order.clothingType}</h3>
                        <p className="text-sm text-[#5c5c5c]">{order.vendorName}</p>
                      </div>
                    </div>
                    <div className={`${config.bg} ${config.color} text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {config.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-[#5c5c5c] text-xs">Fit</p>
                      <p className="font-medium text-[#1a1a1a]">{order.fitType}</p>
                    </div>
                    <div>
                      <p className="text-[#5c5c5c] text-xs">Fabric</p>
                      <p className="font-medium text-[#1a1a1a]">{order.fabricType}</p>
                    </div>
                    <div>
                      <p className="text-[#5c5c5c] text-xs">Price</p>
                      <p className="font-medium text-[#ff4a1c]">
                        {order.price ? `₦${order.price.toLocaleString()}` : 'TBD'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/chat/${order.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#1a1a1a]/10 text-sm font-medium hover:bg-[#1a1a1a]/5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </button>
                    <button className="flex-1 py-2.5 rounded-xl bg-[#ff4a1c]/10 text-[#ff4a1c] text-sm font-medium hover:bg-[#ff4a1c]/20 transition-colors">
                      Track Order
                    </button>
                  </div>
                </div>

                {/* Progress bar for active orders */}
                {['pending', 'accepted', 'in_progress', 'ready'].includes(order.status) && (
                  <div className="px-5 pb-4">
                    <div className="flex items-center gap-2">
                      {['Pending', 'Accepted', 'In Progress', 'Ready'].map((step, idx) => {
                        const statusOrder = ['pending', 'accepted', 'in_progress', 'ready'];
                        const currentIdx = statusOrder.indexOf(order.status);
                        const isActive = idx <= currentIdx;
                        return (
                          <div key={step} className="flex-1 flex items-center gap-1">
                            <div className={`h-1.5 flex-1 rounded-full ${isActive ? 'bg-[#ff4a1c]' : 'bg-[#f5f5f5]'}`} />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-between mt-1">
                      {['Pending', 'Accepted', 'In Progress', 'Ready'].map((step, idx) => {
                        const statusOrder = ['pending', 'accepted', 'in_progress', 'ready'];
                        const currentIdx = statusOrder.indexOf(order.status);
                        return (
                          <span key={step} className={`text-[10px] ${idx <= currentIdx ? 'text-[#ff4a1c]' : 'text-[#5c5c5c]'}`}>
                            {step}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-12 h-12 text-[#5c5c5c] mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-2">No orders yet</h3>
            <p className="text-[#5c5c5c] mb-6">Browse tailors and place your first order</p>
            <button
              onClick={() => navigate('/browse')}
              className="fn-btn-primary"
            >
              Browse Tailors
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
