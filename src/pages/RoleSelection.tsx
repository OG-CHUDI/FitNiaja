import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Scissors, ArrowLeft } from 'lucide-react';

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleSelectRole = (role: 'client' | 'vendor') => {
    navigate('/signup', { state: { role } });
  };

  return (
    <div className="min-h-screen bg-[#e8e3d7] flex flex-col">
      {/* Header */}
      <div className="p-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 bg-[#ff4a1c] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-2xl font-serif">F</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            I am a...
          </h1>
          <p className="text-[#5c5c5c] text-lg">
            Choose how you want to use FitNaija
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl w-full">
          {/* Client Card */}
          <motion.button
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole('client')}
            className="group relative bg-white rounded-3xl p-8 text-left shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#ff4a1c]"
          >
            <div className="w-16 h-16 bg-[#ff4a1c]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#ff4a1c]/20 transition-colors">
              <User className="w-8 h-8 text-[#ff4a1c]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-3">Client</h3>
            <p className="text-[#5c5c5c] text-sm leading-relaxed mb-6">
              I want to find tailors, get AI measurements, and order custom clothing.
            </p>
            <div className="flex items-center gap-2 text-[#ff4a1c] font-medium text-sm">
              <span>Get Started</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </motion.button>

          {/* Vendor Card */}
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole('vendor')}
            className="group relative bg-white rounded-3xl p-8 text-left shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#ff4a1c]"
          >
            <div className="w-16 h-16 bg-[#1a1a1a]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1a1a1a]/10 transition-colors">
              <Scissors className="w-8 h-8 text-[#1a1a1a]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-3">Tailor / Vendor</h3>
            <p className="text-[#5c5c5c] text-sm leading-relaxed mb-6">
              I am a tailor and want to showcase my work, receive orders, and grow my business.
            </p>
            <div className="flex items-center gap-2 text-[#ff4a1c] font-medium text-sm">
              <span>Join as Vendor</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>
          </motion.button>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-sm text-[#5c5c5c]"
        >
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-[#ff4a1c] font-semibold hover:underline"
          >
            Log In
          </button>
        </motion.p>
      </div>
    </div>
  );
}
