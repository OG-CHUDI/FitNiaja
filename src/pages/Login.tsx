import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

function ScrambleInput({
  type = 'text',
  label,
  value,
  onChange,
  required = false,
}: {
  type?: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const frameRef = useRef<number>(0);

  const scramble = useCallback((targetValue: string) => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    
    const chars = targetValue.split('');
    const iterations = 8;
    let frame = 0;
    
    const animate = () => {
      frame++;
      const progress = frame / iterations;
      
      const result = chars.map((char, i) => {
        if (char === ' ') return ' ';
        if (i < chars.length * progress) return char;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join('');
      
      setDisplayValue(result);
      
      if (frame < iterations) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayValue(targetValue);
      }
    };
    
    frameRef.current = requestAnimationFrame(animate);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    onChange(newVal);
    scramble(newVal);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="input-group">
      <input
        ref={inputRef}
        type={inputType}
        className="input-field pr-10"
        value={displayValue}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={required}
        placeholder=" "
      />
      <label className="input-label">{label}</label>
      {type === 'password' && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-0 top-4 text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
      {(isFocused || value) && (
        <motion.div
          layoutId={`underline-${label}`}
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff4a1c]"
        />
      )}
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        navigate('/client');
      }
    } catch {
      setError('Invalid credentials. Try client@fitnaija.com / any password');
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = (email: string) => {
    setEmail(email);
    setPassword('password');
  };

  return (
    <div className="min-h-screen bg-[#e8e3d7] flex">
      {/* Left side - Image */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="/asooke-fabric.jpg"
          alt="Aso Oke fabric"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-12 left-12 right-12">
          <h2 className="font-serif text-4xl font-bold text-white mb-4">
            Welcome back to<br />FitNaija
          </h2>
          <p className="text-white/80 text-lg">
            Your perfect fit is just a login away.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col">
        <div className="p-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            <div className="mb-10">
              <h1 className="font-serif text-4xl font-bold text-[#1a1a1a] mb-2">Log In</h1>
              <p className="text-[#5c5c5c]">Enter your credentials to access your account</p>
            </div>

            {/* Quick login buttons for demo */}
            <div className="mb-6 flex gap-2">
              <button
                type="button"
                onClick={() => quickLogin('client@fitnaija.com')}
                className="text-xs bg-[#ff4a1c]/10 text-[#ff4a1c] px-3 py-1.5 rounded-full hover:bg-[#ff4a1c]/20 transition-colors"
              >
                Demo: Client
              </button>
              <button
                type="button"
                onClick={() => quickLogin('vendor@fitnaija.com')}
                className="text-xs bg-[#1a1a1a]/5 text-[#1a1a1a] px-3 py-1.5 rounded-full hover:bg-[#1a1a1a]/10 transition-colors"
              >
                Demo: Vendor
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <ScrambleInput
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                required
              />
              <ScrambleInput
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                required
              />

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm mt-2"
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
                      Logging in...
                    </>
                  ) : (
                    'Log In'
                  )}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-[#5c5c5c]">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/role-select')}
                className="text-[#ff4a1c] font-semibold hover:underline"
              >
                Get Started
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
