import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingBag, Ruler, Settings } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', path: '/client' },
  { icon: Search, label: 'Browse', path: '/browse' },
  { icon: Ruler, label: 'Measure', path: '/measurements' },
  { icon: ShoppingBag, label: 'Orders', path: '/orders' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 fn-glass border-t border-[#1a1a1a]/5 pb-safe">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all ${
                isActive ? 'text-[#ff4a1c]' : 'text-[#5c5c5c] hover:text-[#1a1a1a]'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute bottom-1 w-1 h-1 bg-[#ff4a1c] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
