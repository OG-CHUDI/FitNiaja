import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, Upload, Scissors, MapPin, Briefcase, Camera, DollarSign } from 'lucide-react';

const STEPS = [
  { title: 'Business Info', icon: Briefcase },
  { title: 'Location', icon: MapPin },
  { title: 'Specialties', icon: Scissors },
  { title: 'Portfolio', icon: Camera },
  { title: 'Pricing', icon: DollarSign },
];

const CLOTHING_SPECIALTIES = [
  'Senator', 'Agbada', 'Wedding Gown', 'Native Wear',
  'Suit', 'Kaftan', 'Corporate Wear', 'Isiagu', 'Aso Oke', 'Casual Wear',
];

export default function VendorOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [shopName, setShopName] = useState('');
  const [yearsExp, setYearsExp] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [portfolioImages, setPortfolioImages] = useState<string[]>([]);
  const [pricing, setPricing] = useState<Record<string, { min: string; max: string }>>({});

  const toggleSpecialty = (s: string) => {
    setSpecialties(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const canProceed = () => {
    switch (step) {
      case 0: return shopName.length > 0;
      case 1: return location.length > 0;
      case 2: return specialties.length > 0;
      case 3: return true;
      case 4: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-[#e8e3d7]">
      {/* Progress Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => step > 0 ? setStep(step - 1) : navigate('/signup')}
              className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {(() => { const Icon = STEPS[step].icon; return <Icon className="w-4 h-4 text-[#ff4a1c]" />; })()}
              <span className="text-sm font-medium">{STEPS[step].title}</span>
            </div>
            <span className="text-sm text-[#5c5c5c]">{step + 1}/{STEPS.length}</span>
          </div>
          <div className="h-1 bg-[#1a1a1a]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#ff4a1c] rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 pb-32">
        <AnimatePresence mode="wait">
          {/* Step 1: Business Info */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">Tell us about your business</h2>
              <p className="text-[#5c5c5c] mb-8">This helps clients find and trust you</p>

              <div className="space-y-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="input-field"
                    value={shopName}
                    onChange={e => setShopName(e.target.value)}
                    required
                    placeholder=" "
                  />
                  <label className="input-label">Shop/Business Name</label>
                </div>

                <div className="input-group">
                  <input
                    type="number"
                    className="input-field"
                    value={yearsExp}
                    onChange={e => setYearsExp(e.target.value)}
                    placeholder=" "
                  />
                  <label className="input-label">Years of Experience</label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1a1a1a] mb-2">About Your Business</label>
                  <textarea
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    placeholder="Tell clients about your craft, experience, and what makes you special..."
                    rows={4}
                    className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20 resize-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Location */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">Where are you located?</h2>
              <p className="text-[#5c5c5c] mb-8">Clients use this to find tailors near them</p>

              <div className="space-y-4">
                <div className="input-group">
                  <input
                    type="text"
                    className="input-field"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    required
                    placeholder=" "
                  />
                  <label className="input-label">City/Area (e.g. Ikeja, Lagos)</label>
                </div>

                <div className="bg-white rounded-2xl p-6 text-center">
                  <MapPin className="w-12 h-12 text-[#5c5c5c] mx-auto mb-3" />
                  <p className="text-sm text-[#5c5c5c]">Map integration coming soon</p>
                  <p className="text-xs text-[#5c5c5c]/60 mt-1">Google Maps & Mapbox placeholder</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Specialties */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">What do you specialize in?</h2>
              <p className="text-[#5c5c5c] mb-8">Select all that apply</p>

              <div className="grid grid-cols-2 gap-3">
                {CLOTHING_SPECIALTIES.map((s) => (
                  <motion.button
                    key={s}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleSpecialty(s)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      specialties.includes(s)
                        ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                        : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${specialties.includes(s) ? 'text-[#ff4a1c]' : 'text-[#1a1a1a]'}`}>
                        {s}
                      </span>
                      {specialties.includes(s) && (
                        <div className="w-5 h-5 bg-[#ff4a1c] rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              {specialties.length > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-[#5c5c5c] mt-4 text-center"
                >
                  {specialties.length} specialties selected
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Step 4: Portfolio */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">Showcase your work</h2>
              <p className="text-[#5c5c5c] mb-8">Upload photos of your best pieces</p>

              <div className="grid grid-cols-2 gap-3">
                {portfolioImages.map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                <label className="aspect-square rounded-2xl border-2 border-dashed border-[#1a1a1a]/20 flex flex-col items-center justify-center cursor-pointer hover:border-[#ff4a1c]/40 transition-colors bg-white">
                  <Upload className="w-8 h-8 text-[#5c5c5c] mb-2" />
                  <span className="text-sm text-[#5c5c5c]">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      files.forEach(file => {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setPortfolioImages(prev => [...prev, ev.target?.result as string]);
                        };
                        reader.readAsDataURL(file);
                      });
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              {portfolioImages.length === 0 && (
                <div className="mt-6 bg-white rounded-2xl p-6">
                  <p className="text-sm text-[#5c5c5c] mb-4">Or use sample portfolio:</p>
                  <button
                    onClick={() => setPortfolioImages(['/portfolio-1.jpg', '/portfolio-2.jpg', '/portfolio-4.jpg'])}
                    className="fn-btn-secondary text-sm"
                  >
                    Load Sample Portfolio
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 5: Pricing */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">Set your pricing</h2>
              <p className="text-[#5c5c5c] mb-8">Clients will see starting prices for each clothing type</p>

              <div className="space-y-4">
                {specialties.length > 0 ? specialties.map((specialty) => (
                  <div key={specialty} className="bg-white rounded-2xl p-5">
                    <h4 className="font-semibold text-[#1a1a1a] mb-3">{specialty}</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-[#5c5c5c] mb-1 block">Starting Price (₦)</label>
                        <input
                          type="number"
                          placeholder="15000"
                          value={pricing[specialty]?.min || ''}
                          onChange={e => setPricing({
                            ...pricing,
                            [specialty]: { ...pricing[specialty], min: e.target.value },
                          })}
                          className="w-full bg-[#f5f5f5] rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#5c5c5c] mb-1 block">Max Price (₦)</label>
                        <input
                          type="number"
                          placeholder="50000"
                          value={pricing[specialty]?.max || ''}
                          onChange={e => setPricing({
                            ...pricing,
                            [specialty]: { ...pricing[specialty], max: e.target.value },
                          })}
                          className="w-full bg-[#f5f5f5] rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
                        />
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="bg-white rounded-2xl p-8 text-center">
                    <p className="text-[#5c5c5c] mb-4">Please select specialties first</p>
                    <button
                      onClick={() => setStep(2)}
                      className="fn-btn-secondary text-sm"
                    >
                      Go Back
                    </button>
                  </div>
                )}
              </div>

              {step === STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 text-center"
                >
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm text-green-600 font-medium">All steps complete!</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#1a1a1a]/5 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="fn-btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {step === STEPS.length - 1 ? (
              <>
                <Check className="w-4 h-4" />
                Complete Setup
              </>
            ) : (
              <>
                Continue
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
