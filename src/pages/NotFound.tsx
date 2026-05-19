import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#e8e3d7] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 bg-[#1a1a1a] rounded-3xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-serif text-5xl font-bold">4</span>
          <span className="text-[#ff4a1c] font-serif text-5xl font-bold">0</span>
          <span className="text-white font-serif text-5xl font-bold">4</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-3">Page Not Found</h1>
        <p className="text-[#5c5c5c] mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="fn-btn-secondary flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="fn-btn-primary flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
