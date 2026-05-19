import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight, ChevronLeft, Upload, Check, Sparkles, Ruler } from 'lucide-react';
import { getVendorById, CLOTHING_TYPES, FIT_TYPES, FABRIC_TYPES } from '../data';

export default function OrderCreate() {
  const { vendorId } = useParams<{ vendorId: string }>();
  const navigate = useNavigate();
  const vendor = getVendorById(vendorId || '');

  const [step, setStep] = useState(0);
  const [orderData, setOrderData] = useState({
    clothingType: '',
    fitType: '',
    fabricType: '',
    deliveryDate: '',
    measurementProfile: null as string | null,
    specialInstructions: '',
    inspirationImages: [] as string[],
  });

  if (!vendor) {
    return (
      <div className="min-h-screen bg-[#e8e3d7] flex items-center justify-center">
        <p>Vendor not found</p>
      </div>
    );
  }

  const steps = [
    { title: 'Clothing Type', subtitle: 'What do you want to make?' },
    { title: 'Style & Fabric', subtitle: 'Choose fit and material' },
    { title: 'Measurements', subtitle: 'Select or add measurements' },
    { title: 'Inspiration', subtitle: 'Upload reference photos' },
    { title: 'Review', subtitle: 'Confirm your order' },
  ];

  const canProceed = () => {
    switch (step) {
      case 0: return !!orderData.clothingType;
      case 1: return !!orderData.fitType && !!orderData.fabricType;
      case 2: return !!orderData.measurementProfile;
      case 3: return true;
      case 4: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Submit order
      navigate('/orders');
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#e8e3d7]">
      {/* Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleBack}
              className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
            >
              {step === 0 ? <ArrowLeft className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-serif text-lg font-bold">{steps[step].title}</h1>
            <span className="text-sm text-[#5c5c5c]">{step + 1}/{steps.length}</span>
          </div>
          <div className="h-1 bg-[#1a1a1a]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#ff4a1c] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 pb-32">
        <AnimatePresence mode="wait">
          {/* Step 1: Clothing Type */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <p className="text-[#5c5c5c] mb-6">{steps[step].subtitle}</p>
              <div className="grid grid-cols-2 gap-3">
                {CLOTHING_TYPES.map((type) => (
                  <motion.button
                    key={type}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setOrderData({ ...orderData, clothingType: type })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      orderData.clothingType === type
                        ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                        : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${orderData.clothingType === type ? 'text-[#ff4a1c]' : 'text-[#1a1a1a]'}`}>
                        {type}
                      </span>
                      {orderData.clothingType === type && (
                        <Check className="w-5 h-5 text-[#ff4a1c]" />
                      )}
                    </div>
                    {vendor.pricing[type] && (
                      <p className="text-xs text-[#5c5c5c] mt-1">
                        From ₦{vendor.pricing[type].min.toLocaleString()}
                      </p>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Fit & Fabric */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <p className="text-[#5c5c5c] mb-6">{steps[step].subtitle}</p>
              
              <h3 className="font-semibold text-[#1a1a1a] mb-3">Fit Type</h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {FIT_TYPES.map((fit) => (
                  <button
                    key={fit}
                    onClick={() => setOrderData({ ...orderData, fitType: fit })}
                    className={`p-4 rounded-2xl border-2 text-center transition-all ${
                      orderData.fitType === fit
                        ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                        : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                    }`}
                  >
                    <span className={`font-medium ${orderData.fitType === fit ? 'text-[#ff4a1c]' : 'text-[#1a1a1a]'}`}>
                      {fit}
                    </span>
                  </button>
                ))}
              </div>

              <h3 className="font-semibold text-[#1a1a1a] mb-3">Fabric Type</h3>
              <div className="grid grid-cols-2 gap-3">
                {FABRIC_TYPES.map((fabric) => (
                  <button
                    key={fabric}
                    onClick={() => setOrderData({ ...orderData, fabricType: fabric })}
                    className={`p-4 rounded-2xl border-2 text-center transition-all ${
                      orderData.fabricType === fabric
                        ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                        : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                    }`}
                  >
                    <span className={`font-medium ${orderData.fabricType === fabric ? 'text-[#ff4a1c]' : 'text-[#1a1a1a]'}`}>
                      {fabric}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <label className="block font-semibold text-[#1a1a1a] mb-2">Delivery Date</label>
                <input
                  type="date"
                  value={orderData.deliveryDate}
                  onChange={e => setOrderData({ ...orderData, deliveryDate: e.target.value })}
                  className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Measurements */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <p className="text-[#5c5c5c] mb-6">{steps[step].subtitle}</p>
              
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => navigate('/ai-demo')}
                  className="w-full bg-black text-white rounded-2xl p-5 flex items-center gap-4 hover:bg-[#1a1a1a] transition-colors"
                >
                  <div className="w-12 h-12 bg-[#ff4a1c] rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold">Use AI Measurement</h4>
                    <p className="text-sm text-white/60">Get measured from photos</p>
                  </div>
                  <ChevronRight className="w-5 h-5 ml-auto text-white/40" />
                </button>

                <button
                  onClick={() => setOrderData({ ...orderData, measurementProfile: 'manual' })}
                  className={`w-full rounded-2xl p-5 flex items-center gap-4 border-2 transition-all ${
                    orderData.measurementProfile === 'manual'
                      ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                      : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                  }`}
                >
                  <div className="w-12 h-12 bg-[#f5f5f5] rounded-xl flex items-center justify-center">
                    <Ruler className="w-6 h-6 text-[#1a1a1a]" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-[#1a1a1a]">Enter Manually</h4>
                    <p className="text-sm text-[#5c5c5c]">Input measurements yourself</p>
                  </div>
                  {orderData.measurementProfile === 'manual' && <Check className="w-5 h-5 text-[#ff4a1c] ml-auto" />}
                </button>

                <button
                  onClick={() => setOrderData({ ...orderData, measurementProfile: 'existing' })}
                  className={`w-full rounded-2xl p-5 flex items-center gap-4 border-2 transition-all ${
                    orderData.measurementProfile === 'existing'
                      ? 'border-[#ff4a1c] bg-[#ff4a1c]/5'
                      : 'border-transparent bg-white hover:border-[#1a1a1a]/10'
                  }`}
                >
                  <div className="w-12 h-12 bg-[#f5f5f5] rounded-xl flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#1a1a1a]" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-[#1a1a1a]">Use My Profile</h4>
                    <p className="text-sm text-[#5c5c5c]">My AI-scanned measurements</p>
                  </div>
                  {orderData.measurementProfile === 'existing' && <Check className="w-5 h-5 text-[#ff4a1c] ml-auto" />}
                </button>
              </div>

              {orderData.measurementProfile === 'manual' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-white rounded-2xl p-5 space-y-4"
                >
                  {[
                    { label: 'Height (cm)', key: 'height' },
                    { label: 'Chest (cm)', key: 'chest' },
                    { label: 'Waist (cm)', key: 'waist' },
                    { label: 'Shoulder (cm)', key: 'shoulder' },
                    { label: 'Sleeve (cm)', key: 'sleeve' },
                    { label: 'Neck (cm)', key: 'neck' },
                  ].map(({ label, key }) => (
                    <div key={key} className="flex items-center justify-between">
                      <label className="text-sm text-[#5c5c5c]">{label}</label>
                      <input
                        type="number"
                        placeholder="0"
                        className="w-24 bg-[#f5f5f5] rounded-lg px-3 py-2 text-right text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 4: Inspiration */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <p className="text-[#5c5c5c] mb-6">{steps[step].subtitle}</p>
              
              <div className="bg-white rounded-2xl p-6 mb-6">
                <div className="border-2 border-dashed border-[#1a1a1a]/20 rounded-xl p-8 text-center hover:border-[#ff4a1c]/40 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-[#5c5c5c] mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#1a1a1a] mb-1">Upload inspiration photos</p>
                  <p className="text-xs text-[#5c5c5c]">Drag and drop or click to browse</p>
                </div>
              </div>

              {vendor.portfolioImages.length > 0 && (
                <div>
                  <h4 className="font-semibold text-[#1a1a1a] mb-3">From {vendor.shopName}&apos;s portfolio</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {vendor.portfolioImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          const newImages = orderData.inspirationImages.includes(img)
                            ? orderData.inspirationImages.filter(im => im !== img)
                            : [...orderData.inspirationImages, img];
                          setOrderData({ ...orderData, inspirationImages: newImages });
                        }}
                        className={`relative aspect-square rounded-xl overflow-hidden ${
                          orderData.inspirationImages.includes(img) ? 'ring-2 ring-[#ff4a1c]' : ''
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        {orderData.inspirationImages.includes(img) && (
                          <div className="absolute inset-0 bg-[#ff4a1c]/20 flex items-center justify-center">
                            <Check className="w-6 h-6 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <label className="block font-semibold text-[#1a1a1a] mb-2">Special Instructions</label>
                <textarea
                  value={orderData.specialInstructions}
                  onChange={e => setOrderData({ ...orderData, specialInstructions: e.target.value })}
                  placeholder="Describe any specific details, colors, embroidery preferences..."
                  rows={4}
                  className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20 resize-none"
                />
              </div>
            </motion.div>
          )}

          {/* Step 5: Review */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <p className="text-[#5c5c5c] mb-6">{steps[step].subtitle}</p>
              
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1a1a1a]/5">
                  <img src={vendor.avatar} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a]">{vendor.shopName}</h4>
                    <p className="text-sm text-[#5c5c5c]">{vendor.fullName}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider">Clothing</p>
                    <p className="font-medium text-[#1a1a1a]">{orderData.clothingType || 'Not selected'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider">Fit</p>
                    <p className="font-medium text-[#1a1a1a]">{orderData.fitType || 'Not selected'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider">Fabric</p>
                    <p className="font-medium text-[#1a1a1a]">{orderData.fabricType || 'Not selected'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider">Delivery</p>
                    <p className="font-medium text-[#1a1a1a]">{orderData.deliveryDate || 'Not set'}</p>
                  </div>
                </div>

                {orderData.specialInstructions && (
                  <div className="pt-4 border-t border-[#1a1a1a]/5">
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider mb-1">Instructions</p>
                    <p className="text-sm text-[#1a1a1a]">{orderData.specialInstructions}</p>
                  </div>
                )}

                {orderData.inspirationImages.length > 0 && (
                  <div className="pt-4 border-t border-[#1a1a1a]/5">
                    <p className="text-xs text-[#5c5c5c] uppercase tracking-wider mb-2">Inspiration</p>
                    <div className="flex gap-2">
                      {orderData.inspirationImages.map((img, i) => (
                        <img key={i} src={img} alt="" className="w-16 h-16 rounded-lg object-cover" />
                      ))}
                    </div>
                  </div>
                )}

                {vendor.pricing[orderData.clothingType] && (
                  <div className="pt-4 border-t border-[#1a1a1a]/5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#5c5c5c]">Estimated Price</p>
                      <p className="text-xl font-bold text-[#ff4a1c]">
                        ₦{vendor.pricing[orderData.clothingType].min.toLocaleString()} - 
                        ₦{vendor.pricing[orderData.clothingType].max.toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
              </div>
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
            className="fn-btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === steps.length - 1 ? (
              <>
                <Check className="w-4 h-4" />
                Submit Order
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
