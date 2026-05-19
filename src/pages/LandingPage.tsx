import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Upload, Search, Ruler, Sparkles, Star, CheckCircle } from 'lucide-react';
import { VENDORS } from '../data';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#e8e3d7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 fn-glass border-b border-[#1a1a1a]/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#ff4a1c] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-serif text-xl font-bold text-[#1a1a1a]">FitNaija</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm font-medium text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors">Problem</a>
            <a href="#solution" className="text-sm font-medium text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors">Solution</a>
            <a href="#ai" className="text-sm font-medium text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors">AI Tech</a>
            <a href="#vendors" className="text-sm font-medium text-[#5c5c5c] hover:text-[#1a1a1a] transition-colors">Tailors</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="text-sm font-medium text-[#1a1a1a] hover:text-[#ff4a1c] transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => navigate('/role-select')}
              className="fn-btn-primary text-sm py-2 px-5"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
            >
              <div className="inline-flex items-center gap-2 bg-[#ff4a1c]/10 text-[#ff4a1c] rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Tailoring
              </div>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#1a1a1a] leading-[0.95] mb-6">
                Your Perfect<br />
                <span className="text-[#ff4a1c]">Fit,</span><br />
                Guaranteed.
              </h1>
              <p className="text-lg text-[#5c5c5c] max-w-md mb-8 leading-relaxed">
                Nigeria's first AI-powered tailoring marketplace. Upload your photo, get measured by AI, and connect with master tailors — all from your phone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/role-select')}
                  className="fn-btn-primary flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' })}
                  className="fn-btn-secondary flex items-center justify-center gap-2"
                >
                  See How It Works
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/hero-agbada.jpg"
                  alt="Nigerian fashion"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md rounded-2xl p-4">
                    <div className="w-12 h-12 bg-[#ff4a1c] rounded-xl flex items-center justify-center">
                      <Ruler className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1a1a]">AI Measurement</p>
                      <p className="text-xs text-[#5c5c5c]">93% accuracy from photos</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 hidden lg:block"
              >
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-[#1a1a1a]">4.8/5</span>
                </div>
                <p className="text-xs text-[#5c5c5c] mt-1">500+ happy clients</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 md:py-32 bg-black text-[#e8e3d7] px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="text-[#ff4a1c] text-sm font-semibold uppercase tracking-wider mb-4">The Problem</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold max-w-3xl mx-auto leading-tight">
              Getting clothes tailored shouldn't require 5 physical visits
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Upload, title: 'Multiple Fittings', desc: 'The average Nigerian visits their tailor 3-5 times before completion, wasting hours in traffic.' },
              { icon: Search, title: 'No Discovery', desc: 'Finding skilled tailors relies on word-of-mouth. There is no way to browse portfolios or compare prices.' },
              { icon: Ruler, title: 'Measurement Errors', desc: 'Hand-measured sizes are often inaccurate, leading to poorly fitting clothes and wasted fabric.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
              >
                <div className="w-14 h-14 bg-[#ff4a1c]/20 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-[#ff4a1c]" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-[#e8e3d7]/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 md:py-32 px-6 bg-[#e8e3d7]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="text-[#ff4a1c] text-sm font-semibold uppercase tracking-wider mb-4">Our Solution</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#1a1a1a] max-w-3xl mx-auto leading-tight">
              The future of African fashion is digital
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              {...fadeInUp}
              className="relative rounded-3xl overflow-hidden"
            >
              <img src="/tailor-workstation.jpg" alt="Tailor workstation" className="w-full h-[450px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-serif text-2xl font-bold">For Tailors</p>
                <p className="text-white/80 text-sm mt-1">Digitize your business. Reach more clients.</p>
              </div>
            </motion.div>
            <div className="space-y-8">
              {[
                { title: 'AI Body Scanning', desc: 'Get accurate measurements from just two photos. Our AI achieves 93% accuracy compared to professional tape measurements.' },
                { title: 'Browse & Discover', desc: 'Explore tailor portfolios, compare prices, read reviews, and find the perfect match for your style.' },
                { title: 'Order & Track', desc: 'Place orders with detailed specifications. Track progress in real-time. Communicate directly with your tailor.' },
                { title: 'Virtual Try-On', desc: 'See how your garment will look before it is sewn. Coming Q3 2024.' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 bg-[#ff4a1c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a] text-lg mb-1">{item.title}</h4>
                    <p className="text-[#5c5c5c] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Technology Section */}
      <section id="ai" className="py-20 md:py-32 bg-black text-[#e8e3d7] px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/liquid-ember.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <p className="text-[#ff4a1c] text-sm font-semibold uppercase tracking-wider mb-4">AI Technology</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Measurements from photos.<br />No tape needed.
              </h2>
              <p className="text-[#e8e3d7]/70 leading-relaxed mb-8">
                Our proprietary AI uses MediaPipe pose detection and computer vision to extract 9 key body measurements from two photos. Stand 2 meters back, strike a pose, and let the algorithm do the rest.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { value: '93%', label: 'Accuracy' },
                  { value: '<5s', label: 'Processing' },
                  { value: '9', label: 'Measurements' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl md:text-4xl font-bold text-[#ff4a1c] font-serif">{stat.value}</p>
                    <p className="text-xs text-[#e8e3d7]/60 mt-1 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate('/ai-demo')}
                className="fn-btn-primary"
              >
                Try AI Demo
              </button>
            </motion.div>
            <motion.div
              {...fadeInUp}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden border border-white/20">
                <img src="/ai-scan-concept.jpg" alt="AI scanning concept" className="w-full h-[400px] object-cover" />
              </div>
              {/* Scanning animation overlay */}
              <motion.div
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff4a1c] to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trending Vendors */}
      <section id="vendors" className="py-20 md:py-32 px-6 bg-[#e8e3d7]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <p className="text-[#ff4a1c] text-sm font-semibold uppercase tracking-wider mb-4">Marketplace</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#1a1a1a]">Top Tailors</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VENDORS.slice(0, 6).map((vendor, i) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onClick={() => navigate(`/vendor/${vendor.id}`)}
                className="fn-card cursor-pointer group"
              >
                <div className="relative mb-4">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <img
                      src={vendor.portfolioImages[0]}
                      alt={vendor.shopName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {vendor.isVerified && (
                    <div className="absolute top-3 right-3 bg-[#ff4a1c] text-white text-xs font-bold px-2 py-1 rounded-full">
                      Verified
                    </div>
                  )}
                </div>
                <div className="flex items-start gap-3">
                  <img
                    src={vendor.avatar}
                    alt={vendor.fullName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#1a1a1a] truncate">{vendor.shopName}</h3>
                    <p className="text-sm text-[#5c5c5c]">{vendor.fullName}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-medium text-[#1a1a1a]">{vendor.rating}</span>
                      </div>
                      <span className="text-xs text-[#5c5c5c]">({vendor.reviewCount} reviews)</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {vendor.specialties.slice(0, 3).map(s => (
                        <span key={s} className="text-xs bg-[#1a1a1a]/5 text-[#5c5c5c] px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate('/browse')}
              className="fn-btn-secondary"
            >
              View All Tailors
            </button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 bg-black text-[#e8e3d7] px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <p className="text-[#ff4a1c] text-sm font-semibold uppercase tracking-wider mb-4">Process</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold">How It Works</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Upload Photo', desc: 'Take two photos of yourself. Front and side view.' },
              { step: '02', title: 'AI Measures', desc: 'Our AI extracts 9 precise body measurements.' },
              { step: '03', title: 'Pick Tailor', desc: 'Browse verified tailors, portfolios, and prices.' },
              { step: '04', title: 'Get Clothes', desc: 'Track your order. Receive perfectly fitted wear.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center"
              >
                <p className="text-6xl md:text-7xl font-bold text-[#ff4a1c]/20 font-serif mb-4">{item.step}</p>
                <h3 className="font-serif text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-[#e8e3d7]/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 bg-[#e8e3d7]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-[#1a1a1a] mb-6 leading-tight">
              Ready to get<br />
              <span className="text-[#ff4a1c]">perfectly fitted?</span>
            </h2>
            <p className="text-lg text-[#5c5c5c] mb-10 max-w-xl mx-auto">
              Join thousands of Nigerians who are already using FitNaija to connect with the best tailors in the country.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/role-select')}
                className="fn-btn-primary text-lg py-4 px-8"
              >
                Get Started Free
              </button>
              <button
                onClick={() => navigate('/browse')}
                className="fn-btn-secondary text-lg py-4 px-8"
              >
                Browse Tailors
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-[#e8e3d7] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#ff4a1c] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <span className="font-serif text-xl font-bold">FitNaija</span>
              </div>
              <p className="text-sm text-[#e8e3d7]/60 leading-relaxed">
                Nigeria's first AI-powered tailoring marketplace. Connecting clients with master tailors through technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-[#e8e3d7]/60">
                <li><button onClick={() => navigate('/browse')} className="hover:text-[#ff4a1c] transition-colors">Browse Tailors</button></li>
                <li><button onClick={() => navigate('/ai-demo')} className="hover:text-[#ff4a1c] transition-colors">AI Measurement</button></li>
                <li><button onClick={() => navigate('/orders')} className="hover:text-[#ff4a1c] transition-colors">Track Orders</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">For Tailors</h4>
              <ul className="space-y-2 text-sm text-[#e8e3d7]/60">
                <li><button onClick={() => navigate('/role-select')} className="hover:text-[#ff4a1c] transition-colors">Join as Vendor</button></li>
                <li><button onClick={() => navigate('/dashboard')} className="hover:text-[#ff4a1c] transition-colors">Vendor Dashboard</button></li>
                <li><span className="hover:text-[#ff4a1c] transition-colors">Pricing</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-[#e8e3d7]/60">
                <li><span>About Us</span></li>
                <li><span>Careers</span></li>
                <li><span>Contact</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#e8e3d7]/40"> 2024 FitNaija. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-[#e8e3d7]/40">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
