import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Camera, Upload, Sparkles, RotateCcw, Check, Ruler, Info } from 'lucide-react';

type DemoStage = 'intro' | 'upload' | 'capture' | 'processing' | 'results';

const INSTRUCTIONS = [
  'Stand 2 meters away from the camera',
  'Wear fitted clothing (no baggy wear)',
  'Ensure full body is visible',
  'Use good, even lighting',
  'Keep arms slightly away from body',
];

const MEASUREMENTS = [
  { label: 'Height', value: 178, unit: 'cm' },
  { label: 'Chest', value: 104, unit: 'cm' },
  { label: 'Waist', value: 88, unit: 'cm' },
  { label: 'Hip', value: 102, unit: 'cm' },
  { label: 'Shoulder', value: 42, unit: 'cm' },
  { label: 'Sleeve', value: 62, unit: 'cm' },
  { label: 'Neck', value: 40, unit: 'cm' },
  { label: 'Thigh', value: 60, unit: 'cm' },
  { label: 'Inseam', value: 78, unit: 'cm' },
];

const PROCESSING_STEPS = [
  'Uploading images...',
  'Detecting pose landmarks...',
  'Segmenting body...',
  'Extracting measurements...',
  'Running ML correction...',
  'Finalizing results...',
];

export default function AIDemo() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<DemoStage>('intro');
  const [currentStep, setCurrentStep] = useState(0);
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [sideImage, setSideImage] = useState<string | null>(null);
  const [processingProgress, setProcessingProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (stage === 'processing') {
      const interval = setInterval(() => {
        setProcessingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage('results'), 500);
            return 100;
          }
          const step = Math.floor(prev / (100 / PROCESSING_STEPS.length));
          setCurrentStep(Math.min(step, PROCESSING_STEPS.length - 1));
          return prev + 1.5;
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === 'capture' && videoRef.current) {
      navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'user' } })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play();
          }
        })
        .catch(() => {
          // Fallback: show upload instead
          setStage('upload');
        });
    }
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, [stage]);

  const handleCapture = () => {
    if (canvasRef.current && videoRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        if (!frontImage) {
          setFrontImage(dataUrl);
        } else if (!sideImage) {
          setSideImage(dataUrl);
          // Stop camera
          if (videoRef.current?.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
          }
          setStage('processing');
        }
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'side') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (type === 'front') {
          setFrontImage(ev.target?.result as string);
        } else {
          setSideImage(ev.target?.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const startProcessing = () => {
    if (frontImage && sideImage) {
      setStage('processing');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/measurements')}
              className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#ff4a1c]" />
              <h1 className="font-serif text-lg font-bold">AI Measurement</h1>
            </div>
          </div>
          {stage !== 'intro' && stage !== 'processing' && (
            <button
              onClick={() => {
                setStage('intro');
                setFrontImage(null);
                setSideImage(null);
                setProcessingProgress(0);
                setCurrentStep(0);
              }}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {/* Intro Stage */}
          {stage === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="relative mb-8">
                <img
                  src="/ai-scan-concept.jpg"
                  alt="AI Scan"
                  className="w-full h-64 object-cover rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-3xl" />
                <motion.div
                  animate={{ top: ['10%', '90%', '10%'] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff4a1c] to-transparent"
                />
              </div>

              <h2 className="font-serif text-3xl font-bold mb-4">AI Body Measurement</h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Our AI extracts 9 precise body measurements from just two photos. 
                No tape measure needed. 93% accuracy guaranteed.
              </p>

              <div className="bg-white/5 rounded-2xl p-5 mb-8 text-left">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#ff4a1c]" />
                  Before You Start
                </h3>
                <ul className="space-y-3">
                  {INSTRUCTIONS.map((instruction, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/70"
                    >
                      <Check className="w-4 h-4 text-[#ff4a1c] flex-shrink-0 mt-0.5" />
                      {instruction}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setStage('upload')}
                className="fn-btn-primary w-full py-4 text-lg"
              >
                Start Measurement
              </button>
            </motion.div>
          )}

          {/* Upload Stage */}
          {stage === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <h2 className="font-serif text-2xl font-bold mb-2">Upload Photos</h2>
              <p className="text-white/60 mb-6">Upload front and side view photos</p>

              <div className="space-y-4">
                {/* Front Photo */}
                <div className={`relative rounded-2xl overflow-hidden border-2 transition-all ${
                  frontImage ? 'border-[#ff4a1c]' : 'border-white/10'
                }`}>
                  {frontImage ? (
                    <div className="relative">
                      <img src={frontImage} alt="Front view" className="w-full h-64 object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="bg-[#ff4a1c] rounded-full p-2">
                          <Check className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <button
                        onClick={() => setFrontImage(null)}
                        className="absolute top-3 right-3 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-64 cursor-pointer hover:bg-white/5 transition-colors">
                      <Camera className="w-10 h-10 text-white/30 mb-3" />
                      <p className="font-medium mb-1">Front View</p>
                      <p className="text-sm text-white/40">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => handleFileUpload(e, 'front')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Side Photo */}
                <div className={`relative rounded-2xl overflow-hidden border-2 transition-all ${
                  sideImage ? 'border-[#ff4a1c]' : 'border-white/10'
                }`}>
                  {sideImage ? (
                    <div className="relative">
                      <img src={sideImage} alt="Side view" className="w-full h-64 object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="bg-[#ff4a1c] rounded-full p-2">
                          <Check className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <button
                        onClick={() => setSideImage(null)}
                        className="absolute top-3 right-3 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-64 cursor-pointer hover:bg-white/5 transition-colors">
                      <Upload className="w-10 h-10 text-white/30 mb-3" />
                      <p className="font-medium mb-1">Side View</p>
                      <p className="text-sm text-white/40">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => handleFileUpload(e, 'side')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <button
                onClick={startProcessing}
                disabled={!frontImage || !sideImage}
                className="fn-btn-primary w-full mt-6 py-4 disabled:opacity-40"
              >
                {frontImage && sideImage ? 'Analyze Photos' : 'Upload Both Photos'}
              </button>

              <button
                onClick={() => setStage('capture')}
                className="w-full mt-3 py-3 text-sm text-white/40 hover:text-white/60 transition-colors"
              >
                Or use camera instead
              </button>
            </motion.div>
          )}

          {/* Camera Capture Stage */}
          {stage === 'capture' && (
            <motion.div
              key="capture"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="font-serif text-2xl font-bold mb-2 text-center">
                {!frontImage ? 'Front View' : 'Side View'}
              </h2>
              <p className="text-white/60 mb-4 text-center">
                {!frontImage ? 'Stand facing the camera' : 'Turn to your side'}
              </p>

              <div className="relative rounded-2xl overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  className="w-full h-80 object-cover"
                  playsInline
                  muted
                />
                <canvas ref={canvasRef} className="hidden" />
                
                {/* Body outline guide */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <img
                    src="/silhouette.jpg"
                    alt=""
                    className="h-64 opacity-20"
                  />
                </div>

                {/* Scan line */}
                <motion.div
                  animate={{ top: ['5%', '95%', '5%'] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff4a1c] to-transparent"
                />
              </div>

              <div className="flex justify-center mt-6">
                <button
                  onClick={handleCapture}
                  className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <div className="w-12 h-12 bg-[#ff4a1c] rounded-full" />
                </button>
              </div>

              <p className="text-center text-white/40 text-sm mt-3">
                Tap to capture {!frontImage ? 'front' : 'side'} view
              </p>
            </motion.div>
          )}

          {/* Processing Stage */}
          {stage === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              {/* Processing Animation */}
              <div className="relative w-48 h-48 mx-auto mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60" cy="60" r="50"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="60" cy="60" r="50"
                    fill="none"
                    stroke="#ff4a1c"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${processingProgress * 3.14} 314`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="w-8 h-8 text-[#ff4a1c] mx-auto mb-1 animate-pulse" />
                    <p className="text-2xl font-bold">{Math.round(processingProgress)}%</p>
                  </div>
                </div>
              </div>

              <h2 className="font-serif text-2xl font-bold mb-2">Analyzing...</h2>
              <p className="text-white/60 mb-8">{PROCESSING_STEPS[currentStep]}</p>

              {/* Pipeline visualization */}
              <div className="space-y-2 max-w-xs mx-auto">
                {PROCESSING_STEPS.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                      i <= currentStep ? 'bg-white/10' : 'bg-transparent'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      i < currentStep ? 'bg-[#ff4a1c]' :
                      i === currentStep ? 'bg-[#ff4a1c]/50 animate-pulse' :
                      'bg-white/10'
                    }`}>
                      {i < currentStep ? <Check className="w-3 h-3" /> : i + 1}
                    </div>
                    <span className={`text-sm ${i <= currentStep ? 'text-white' : 'text-white/30'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Results Stage */}
          {stage === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Check className="w-8 h-8 text-white" />
                </motion.div>
                <h2 className="font-serif text-3xl font-bold mb-2">Measurements Ready</h2>
                <p className="text-white/60">AI-generated with 93% accuracy</p>
              </div>

              {/* Preview images with scan overlay */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {frontImage && (
                  <div className="relative rounded-xl overflow-hidden">
                    <img src={frontImage} alt="" className="w-full h-40 object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-xs text-white/80">Front View</div>
                  </div>
                )}
                {sideImage && (
                  <div className="relative rounded-xl overflow-hidden">
                    <img src={sideImage} alt="" className="w-full h-40 object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-xs text-white/80">Side View</div>
                  </div>
                )}
              </div>

              {/* Measurements Grid */}
              <div className="bg-white/5 rounded-2xl p-5 mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#ff4a1c]" />
                  Body Measurements
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {MEASUREMENTS.map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-white/5 rounded-xl p-3 text-center"
                    >
                      <p className="text-xs text-white/50 mb-1">{m.label}</p>
                      <p className="text-xl font-bold text-[#ff4a1c]">{m.value}</p>
                      <p className="text-xs text-white/40">{m.unit}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Save CTA */}
              <button
                onClick={() => navigate('/measurements')}
                className="fn-btn-primary w-full py-4"
              >
                Save to My Profile
              </button>
              <button
                onClick={() => {
                  setStage('intro');
                  setFrontImage(null);
                  setSideImage(null);
                  setProcessingProgress(0);
                }}
                className="w-full mt-3 py-3 text-sm text-white/40 hover:text-white/60 transition-colors"
              >
                Scan Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
