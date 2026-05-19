import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit2, Trash2, Sparkles, Check } from 'lucide-react';
import BottomNav from '../components/BottomNav';

interface MeasurementForm {
  name: string;
  height: string;
  chest: string;
  waist: string;
  hip: string;
  shoulder: string;
  sleeve: string;
  neck: string;
  thigh: string;
  inseam: string;
}

const initialForm: MeasurementForm = {
  name: '', height: '', chest: '', waist: '', hip: '',
  shoulder: '', sleeve: '', neck: '', thigh: '', inseam: '',
};

export default function Measurements() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<MeasurementForm>(initialForm);
  const [profiles, setProfiles] = useState([
    {
      id: '1', name: 'My Profile', isAI: true,
      height: 178, chest: 104, waist: 88, hip: 102,
      shoulder: 42, sleeve: 62, neck: 40, thigh: 60, inseam: 78,
    },
    {
      id: '2', name: 'Sister Profile', isAI: false,
      height: 165, chest: 90, waist: 72, hip: 96,
      shoulder: 38, sleeve: 58, neck: 34, thigh: 54, inseam: 70,
    },
  ]);

  const handleSave = () => {
    const newProfile = {
      id: Date.now().toString(),
      name: form.name || 'New Profile',
      isAI: false,
      height: Number(form.height) || 0,
      chest: Number(form.chest) || 0,
      waist: Number(form.waist) || 0,
      hip: Number(form.hip) || 0,
      shoulder: Number(form.shoulder) || 0,
      sleeve: Number(form.sleeve) || 0,
      neck: Number(form.neck) || 0,
      thigh: Number(form.thigh) || 0,
      inseam: Number(form.inseam) || 0,
    };
    setProfiles([...profiles, newProfile]);
    setForm(initialForm);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setProfiles(profiles.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#e8e3d7] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 fn-glass border-b border-[#1a1a1a]/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/client')}
              className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-2xl font-bold">My Measurements</h1>
          </div>
          <button
            onClick={() => navigate('/ai-demo')}
            className="flex items-center gap-1.5 bg-[#ff4a1c]/10 text-[#ff4a1c] px-3 py-1.5 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Scan
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6">
        {/* AI Measurement CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate('/ai-demo')}
          className="bg-black rounded-2xl p-6 mb-6 cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#ff4a1c] rounded-xl flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg">Get AI-Measured</h3>
              <p className="text-white/60 text-sm">Take 2 photos and get 9 precise body measurements</p>
            </div>
            <ArrowLeft className="w-5 h-5 text-white/40 rotate-180" />
          </div>
        </motion.div>

        {/* Profiles List */}
        <div className="space-y-4">
          {profiles.map((profile, i) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-[#1a1a1a]">{profile.name}</h3>
                  {profile.isAI && (
                    <span className="bg-[#ff4a1c]/10 text-[#ff4a1c] text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-[#f5f5f5] rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4 text-[#5c5c5c]" />
                  </button>
                  <button
                    onClick={() => handleDelete(profile.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Height', value: profile.height },
                  { label: 'Chest', value: profile.chest },
                  { label: 'Waist', value: profile.waist },
                  { label: 'Hip', value: profile.hip },
                  { label: 'Shoulder', value: profile.shoulder },
                  { label: 'Sleeve', value: profile.sleeve },
                  { label: 'Neck', value: profile.neck },
                  { label: 'Thigh', value: profile.thigh },
                  { label: 'Inseam', value: profile.inseam },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[#f5f5f5] rounded-xl p-3 text-center">
                    <p className="text-xs text-[#5c5c5c] mb-1">{label}</p>
                    <p className="font-semibold text-[#1a1a1a]">{value}<span className="text-xs text-[#5c5c5c]">cm</span></p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add New Button */}
        {!showForm && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowForm(true)}
            className="w-full mt-4 border-2 border-dashed border-[#1a1a1a]/20 rounded-2xl p-6 flex items-center justify-center gap-2 text-[#5c5c5c] hover:border-[#ff4a1c]/40 hover:text-[#ff4a1c] transition-all"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add Measurement Profile</span>
          </motion.button>
        )}

        {/* Add Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 mt-4 shadow-sm"
          >
            <h3 className="font-semibold text-[#1a1a1a] mb-4">New Profile</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Profile name (e.g. My Measurements)"
                className="w-full bg-[#f5f5f5] rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20"
              />
              <div className="grid grid-cols-3 gap-3">
                {Object.keys(initialForm).filter(k => k !== 'name').map((key) => (
                  <div key={key}>
                    <label className="text-xs text-[#5c5c5c] capitalize">{key} (cm)</label>
                    <input
                      type="number"
                      value={form[key as keyof MeasurementForm]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      className="w-full bg-[#f5f5f5] rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#ff4a1c]/20 mt-1"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 rounded-xl border-2 border-[#1a1a1a]/10 text-[#5c5c5c] font-medium hover:bg-[#1a1a1a]/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 fn-btn-primary flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                Save
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
