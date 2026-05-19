import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Clock, ArrowLeft, MessageCircle, Plus, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getVendorById, getReviewsByVendor } from '../data';
import type { Review } from '../data';

export default function VendorProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const vendor = getVendorById(id || '');
  const reviews = getReviewsByVendor(id || '');
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'pricing'>('portfolio');

  if (!vendor) {
    return (
      <div className="min-h-screen bg-[#e8e3d7] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold mb-2">Vendor not found</h2>
          <button onClick={() => navigate('/browse')} className="text-[#ff4a1c] font-medium">
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  const openGallery = (img: string, idx: number) => {
    setSelectedImage(img);
    setImageIndex(idx);
  };

  const nextImage = () => {
    const next = (imageIndex + 1) % vendor.portfolioImages.length;
    setImageIndex(next);
    setSelectedImage(vendor.portfolioImages[next]);
  };

  const prevImage = () => {
    const prev = (imageIndex - 1 + vendor.portfolioImages.length) % vendor.portfolioImages.length;
    setImageIndex(prev);
    setSelectedImage(vendor.portfolioImages[prev]);
  };

  return (
    <div className="min-h-screen bg-[#e8e3d7]">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80">
        <img
          src={vendor.coverImage}
          alt={vendor.shopName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        {vendor.isVerified && (
          <div className="absolute top-4 right-4 bg-[#ff4a1c] text-white text-xs font-bold px-3 py-1.5 rounded-full">
            Verified Tailor
          </div>
        )}
      </div>

      {/* Profile Info */}
      <div className="max-w-3xl mx-auto px-4 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-lg"
        >
          <div className="flex items-start gap-4">
            <img
              src={vendor.avatar}
              alt={vendor.fullName}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md -mt-14"
            />
            <div className="flex-1">
              <h1 className="font-serif text-2xl font-bold text-[#1a1a1a]">{vendor.shopName}</h1>
              <p className="text-[#5c5c5c] text-sm">{vendor.fullName}</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-medium">{vendor.rating}</span>
                  <span className="text-sm text-[#5c5c5c]">({vendor.reviewCount})</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-[#5c5c5c]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{vendor.yearsOfExperience} years</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-[#5c5c5c] mt-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{vendor.location}</span>
              </div>
            </div>
          </div>

          <p className="text-[#5c5c5c] text-sm leading-relaxed mt-4">
            {vendor.bio}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {vendor.specialties.map(s => (
              <span key={s} className="bg-[#f5f5f5] text-[#1a1a1a] text-xs font-medium px-3 py-1.5 rounded-full">
                {s}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => navigate(`/order/${vendor.id}`)}
              className="flex-1 fn-btn-primary flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Place Order
            </button>
            <button
              onClick={() => {}}
              className="p-3 border-2 border-[#1a1a1a]/10 rounded-full hover:bg-[#1a1a1a]/5 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white/50 backdrop-blur-sm rounded-xl p-1 mt-6">
          {(['portfolio', 'reviews', 'pricing'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all capitalize ${
                activeTab === tab
                  ? 'bg-[#1a1a1a] text-white'
                  : 'text-[#5c5c5c] hover:text-[#1a1a1a]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-2 gap-3 mt-6 pb-8"
            >
              {vendor.portfolioImages.map((img, i) => (
                <motion.div
                  key={img}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openGallery(img, i)}
                  className="aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-sm"
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 mt-6 pb-8"
            >
              {reviews.map((review: Review) => (
                <div key={review.id} className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-[#f5f5f5] rounded-full flex items-center justify-center">
                        <span className="font-semibold text-[#1a1a1a]">{review.clientName[0]}</span>
                      </div>
                      <span className="font-medium text-[#1a1a1a]">{review.clientName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#5c5c5c] text-sm leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-[#5c5c5c] mt-3">{review.createdAt}</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-[#5c5c5c]">No reviews yet</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'pricing' && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3 mt-6 pb-8"
            >
              {Object.entries(vendor.pricing).map(([type, range]) => (
                <div key={type} className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a]">{type}</h4>
                    <p className="text-sm text-[#5c5c5c]">Starting price</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#ff4a1c]">₦{range.min.toLocaleString()}</p>
                    <p className="text-xs text-[#5c5c5c]">up to ₦{range.max.toLocaleString()}</p>
                  </div>
                </div>
              ))}
              {Object.keys(vendor.pricing).length === 0 && (
                <div className="text-center py-12">
                  <p className="text-[#5c5c5c]">No pricing set yet</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Image Gallery Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={selectedImage}
              alt=""
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {vendor.portfolioImages.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${i === imageIndex ? 'bg-white w-6' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
