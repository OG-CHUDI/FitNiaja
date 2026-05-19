import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, User, Scissors } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type UserRole = 'client' | 'vendor';

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialRole = (location.state?.role as UserRole) || null;
  const { signup } = useAuth();

  const [step, setStep] = useState<'role' | 'form'>(initialRole ? 'form' : 'role');
  const [role, setRole] = useState<UserRole>(initialRole || 'client');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      await signup({
        email,
        password,
        fullName,
        phone,
        role,
      });

      if (role === 'vendor') {
        navigate('/onboarding');
      } else {
        navigate('/client');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-[#e8e3d7] flex flex-col">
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-serif text-4xl font-bold text-[#1a1a1a] mb-3">Join FitNaija</h1>
            <p className="text-[#5c5c5c]">Select your role to get started</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-md w-full">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setRole('client'); setStep('form'); }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-[#ff4a1c] text-center"
            >
              <User className="w-10 h-10 text-[#ff4a1c] mx-auto mb-3" />
              <h3 className="font-semibold text-[#1a1a1a]">Client</h3>
              <p className="text-xs text-[#5c5c5c] mt-1">I want to order clothes</p>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setRole('vendor'); setStep('form'); }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-[#ff4a1c] text-center"
            >
              <Scissors className="w-10 h-10 text-[#1a1a1a] mx-auto mb-3" />
              <h3 className="font-semibold text-[#1a1a1a]">Tailor</h3>
              <p className="text-xs text-[#5c5c5c] mt-1">I want to sell my craft</p>
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e8e3d7] flex">
      {/* Left side */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src={role === 'client' ? '/hero-agbada.jpg' : '/tailor-workstation.jpg'}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-12 left-12 right-12">
          <h2 className="font-serif text-4xl font-bold text-white mb-4">
            {role === 'client' ? 'Find Your Perfect Tailor' : 'Grow Your Business'}
          </h2>
          <p className="text-white/80 text-lg">
            {role === 'client'
              ? 'Join thousands of Nigerians getting perfectly fitted clothes.'
              : 'Connect with clients and showcase your craftsmanship.'}
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 flex items-center justify-between">
          <button
            onClick={() => setStep('role')}
            className="flex items-center gap-2 text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-medium px-3 py-1 rounded-full ${role === 'client' ? 'bg-[#ff4a1c]/10 text-[#ff4a1c]' : 'bg-[#1a1a1a]/5 text-[#1a1a1a]'}`}>
              {role === 'client' ? 'Client' : 'Vendor'}
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            <div className="mb-8">
              <h1 className="font-serif text-4xl font-bold text-[#1a1a1a] mb-2">Create Account</h1>
              <p className="text-[#5c5c5c]">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="input-group">
                <input
                  type="text"
                  className="input-field"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  required
                  placeholder=" "
                />
                <label className="input-label">Full Name</label>
              </div>

              <div className="input-group">
                <input
                  type="email"
                  className="input-field"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder=" "
                />
                <label className="input-label">Email Address</label>
              </div>

              <div className="input-group">
                <input
                  type="tel"
                  className="input-field"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  required
                  placeholder=" "
                />
                <label className="input-label">Phone Number</label>
              </div>

              <div className="input-group">
                <input
                  type="password"
                  className="input-field"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder=" "
                />
                <label className="input-label">Password</label>
              </div>

              <div className="input-group">
                <input
                  type="password"
                  className="input-field"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  required
                  placeholder=" "
                />
                <label className="input-label">Confirm Password</label>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm"
                >
                  {error}
                </motion.p>
              )}

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="fn-btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-[#5c5c5c]">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-[#ff4a1c] font-semibold hover:underline"
              >
                Log In
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
