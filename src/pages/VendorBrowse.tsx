import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Star, MapPin, ArrowLeft, X } from 'lucide-react';
import { VENDORS } from '../data';
import BottomNav from '../components/BottomNav';

const SPECIALTIES = ['All', 'Agbada', 'Senator', 'Native Wear', 'Suit', 'Kaftan', 'Wedding Gown', 'Corporate Wear', 'Isiagu', 'Aso Oke'];

export default function VendorBrowse() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'price'>('rating');

  const filteredVendors = VENDORS.filter(vendor => {
    const matchesSearch = !searchQuery || 
      vendor.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSpecialty = selectedSpecialty === 'All' || vendor.specialties.includes(selectedSpecialty);
    
    return matchesSearch && matchesSpecialty;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'experience') return b.yearsOfExperience - a.yearsOfExperience;
    return 0;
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
            <h1 className="font-serif text-2xl font-bold">Find Tailors</h1>
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c5c5c]" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search tailors, styles..."
                className="w-full bg-white rounded-xl pl-10 pr-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-[#5c5c5c]" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl shadow-sm transition-colors ${showFilters ? 'bg-[#ff4a1c] text-white' : 'bg-white text-[#1a1a1a]'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Specialty Chips */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
            {SPECIALTIES.map(specialty => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedSpecialty === specialty
                    ? 'bg-[#ff4a1c] text-white'
                    : 'bg-white text-[#5c5c5c] hover:bg-[#1a1a1a]/5'
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-white border-b border-[#1a1a1a]/5 px-4 py-4"
        >
          <div className="max-w-7xl mx-auto">
            <p className="text-sm font-medium text-[#1a1a1a] mb-2">Sort by</p>
            <div className="flex gap-2">
              {(['rating', 'experience', 'price'] as const).map(sort => (
                <button
                  key={sort}
                  onClick={() => setSortBy(sort)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    sortBy === sort ? 'bg-[#1a1a1a] text-white' : 'bg-[#f5f5f5] text-[#5c5c5c]'
                  }`}
                >
                  {sort.charAt(0).toUpperCase() + sort.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <p className="text-sm text-[#5c5c5c] mb-4">{filteredVendors.length} tailors found</p>
        
        <div className="space-y-4">
          {filteredVendors.map((vendor, i) => (
            <motion.div
              key={vendor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.01 }}
              onClick={() => navigate(`/vendor/${vendor.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="relative h-48">
                <img
                  src={vendor.coverImage}
                  alt={vendor.shopName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  {vendor.isVerified && (
                    <span className="bg-[#ff4a1c] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <img
                    src={vendor.avatar}
                    alt={vendor.fullName}
                    className="w-14 h-14 rounded-full border-2 border-white object-cover"
                  />
                  <div>
                    <h3 className="text-white font-semibold text-lg">{vendor.shopName}</h3>
                    <div className="flex items-center gap-1 text-white/80 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{vendor.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-medium text-[#1a1a1a]">{vendor.rating}</span>
                    <span className="text-sm text-[#5c5c5c]">({vendor.reviewCount} reviews)</span>
                  </div>
                  <span className="text-sm text-[#5c5c5c]">{vendor.yearsOfExperience} yrs exp</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {vendor.specialties.map(s => (
                    <span key={s} className="text-xs bg-[#f5f5f5] text-[#5c5c5c] px-2.5 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
                {Object.entries(vendor.pricing).slice(0, 2).map(([type, range]) => (
                  <p key={type} className="text-xs text-[#5c5c5c] mt-2">
                    {type}: From ₦{range.min.toLocaleString()}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-[#5c5c5c] mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-2">No tailors found</h3>
            <p className="text-[#5c5c5c]">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
