import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Ruler, ShoppingBag, MessageCircle, TrendingUp, Star, ArrowRight, Sparkles } from 'lucide-react';
import { VENDORS, ORDERS } from '../data';
import BottomNav from '../components/BottomNav';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};

export default function ClientHome() {
  const navigate = useNavigate();
  const myOrders = ORDERS.filter(o => o.clientId === 'client-1');
  const activeOrders = myOrders.filter(o => ['pending', 'accepted', 'in_progress'].includes(o.status));

  return (
    <div className="min-h-screen bg-[#e8e3d7] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#ff4a1c] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-serif text-lg font-bold">FitNaija</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/ai-demo')}
                className="flex items-center gap-1.5 bg-[#ff4a1c]/10 text-[#ff4a1c] px-3 py-1.5 rounded-full text-xs font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI Measure
              </button>
              <img
                src="/vendor-1.jpg"
                alt="Profile"
                className="w-9 h-9 rounded-full object-cover border-2 border-white cursor-pointer"
                onClick={() => navigate('/settings')}
              />
            </div>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4"
          >
            <button
              onClick={() => navigate('/browse')}
              className="w-full bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow text-left"
            >
              <Search className="w-5 h-5 text-[#5c5c5c]" />
              <span className="text-[#5c5c5c] text-sm">Search tailors, styles...</span>
            </button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6 space-y-8">
        {/* Quick Actions */}
        <motion.div
          {...fadeInUp}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { icon: Ruler, label: 'My Measurements', action: () => navigate('/measurements'), color: 'bg-[#ff4a1c]/10 text-[#ff4a1c]' },
            { icon: ShoppingBag, label: 'My Orders', action: () => navigate('/orders'), color: 'bg-blue-50 text-blue-600' },
            { icon: MessageCircle, label: 'Messages', action: () => {}, color: 'bg-green-50 text-green-600' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#1a1a1a] text-center">{item.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <motion.div {...fadeInUp}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">Active Orders</h2>
              <button
                onClick={() => navigate('/orders')}
                className="text-sm text-[#ff4a1c] font-medium flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {activeOrders.map((order) => (
                <motion.div
                  key={order.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => navigate(`/chat/${order.id}`)}
                  className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={order.inspirationImages[0] || '/portfolio-1.jpg'}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-[#1a1a1a] truncate">{order.clothingType}</h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          order.status === 'in_progress' ? 'bg-blue-50 text-blue-600' :
                          order.status === 'accepted' ? 'bg-green-50 text-green-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-[#5c5c5c]">{order.vendorName}</p>
                      <p className="text-xs text-[#5c5c5c] mt-1">Due {order.deliveryDate}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Trending Vendors */}
        <motion.div {...fadeInUp}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl font-bold text-[#1a1a1a]">Trending Tailors</h2>
            <button
              onClick={() => navigate('/browse')}
              className="text-sm text-[#ff4a1c] font-medium flex items-center gap-1"
            >
              See All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            {VENDORS.slice(0, 5).map((vendor, i) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(`/vendor/${vendor.id}`)}
                className="flex-shrink-0 w-64 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer snap-start"
              >
                <div className="relative h-40">
                  <img
                    src={vendor.coverImage}
                    alt={vendor.shopName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <img
                      src={vendor.avatar}
                      alt={vendor.fullName}
                      className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    />
                    {vendor.isVerified && (
                      <span className="bg-[#ff4a1c] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#1a1a1a] truncate">{vendor.shopName}</h3>
                  <p className="text-sm text-[#5c5c5c]">{vendor.specialties.slice(0, 2).join(', ')}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium">{vendor.rating}</span>
                    <span className="text-xs text-[#5c5c5c]">({vendor.reviewCount})</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div {...fadeInUp}>
          <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-4">Browse by Style</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'Agbada', image: '/portfolio-2.jpg', count: 12 },
              { name: 'Senator', image: '/portfolio-1.jpg', count: 8 },
              { name: 'Native Wear', image: '/portfolio-5.jpg', count: 15 },
              { name: 'Wedding', image: '/portfolio-3.jpg', count: 6 },
            ].map((cat) => (
              <button
                key={cat.name}
                onClick={() => navigate('/browse')}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                  <p className="text-white/70 text-xs">{cat.count} tailors</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div {...fadeInUp} className="bg-black rounded-3xl p-6 text-white">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-[#ff4a1c]" />
            <h3 className="font-semibold">Platform Stats</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '50+', label: 'Verified Tailors' },
              { value: '1.2K', label: 'Orders Placed' },
              { value: '93%', label: 'AI Accuracy' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold font-serif text-[#ff4a1c]">{stat.value}</p>
                <p className="text-xs text-white/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
