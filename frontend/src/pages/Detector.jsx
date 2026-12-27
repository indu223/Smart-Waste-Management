import React, { useState, useRef } from 'react';
import { 
  Upload, 
  ScanLine, 
  Trash2, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Recycle, 
  Sparkles, 
  ArrowRight, 
  Info, 
  ShieldCheck, 
  Leaf, 
  Wrench, 
  Package, 
  Camera, 
  HelpCircle,
  TrendingUp,
  Clock,
  Globe2
} from 'lucide-react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { SAMPLE_IMAGES } from '../data/sampleImages';

export default function Detector({ setActiveTab, onScanCompleted }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [activeTabSub, setActiveTabSub] = useState('recycling'); // 'recycling' | 'disposal' | 'eco'
  const fileInputRef = useRef(null);

  // Handle Drag & Drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid format. Please upload JPG, JPEG, or PNG images.');
      return;
    }
    if (file.size > 16 * 1024 * 1024) {
      setError('File is too large. Max size allowed is 16MB.');
      return;
    }

    setError(null);
    setResult(null);
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  // Select Sample Image for Instant Testing
  const handleSelectSample = async (sample) => {
    setError(null);
    setResult(null);
    setIsAnalyzing(true);
    setPreviewUrl(sample.url);

    try {
      // Fetch sample blob and convert to File
      const response = await fetch(sample.url);
      const blob = await response.blob();
      const file = new File([blob], `${sample.id}.jpg`, { type: 'image/jpeg' });
      setSelectedFile(file);

      // Perform AI Analysis
      await runAnalysis(file);
    } catch (err) {
      console.error(err);
      setError('Failed to load sample image for inference.');
      setIsAnalyzing(false);
    }
  };

  // Run AI Analysis via Flask API
  const runAnalysis = async (fileToAnalyze = selectedFile) => {
    if (!fileToAnalyze) return;

    setIsAnalyzing(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', fileToAnalyze);

    try {
      const response = await axios.post('/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 25000
      });

      if (response.data && response.data.success) {
        setResult(response.data);
        if (!response.data.is_uncertain) {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
          });
        }
        if (onScanCompleted) {
          onScanCompleted();
        }
      } else {
        setError(response.data.error || 'Failed to analyze waste image.');
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.error || 
        'AI Server connection error. Please ensure the Flask backend is running on http://127.0.0.1:5000.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getCategoryStyles = (categoryCode) => {
    switch (categoryCode) {
      case 'WET':
        return {
          badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
          bgGlow: 'from-emerald-500/10 to-transparent',
          icon: Leaf,
          colorName: 'Green Bin (Wet Waste)'
        };
      case 'DRY':
        return {
          badge: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
          bgGlow: 'from-blue-500/10 to-transparent',
          icon: Package,
          colorName: 'Blue Bin (Dry Waste)'
        };
      case 'METAL':
        return {
          badge: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
          bgGlow: 'from-slate-500/10 to-transparent',
          icon: Wrench,
          colorName: 'Silver / Grey Bin (Metal Waste)'
        };
      default:
        return {
          badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
          bgGlow: 'from-amber-500/10 to-transparent',
          icon: AlertTriangle,
          colorName: 'Unclassified'
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-xs font-bold">
          <ScanLine className="w-4 h-4" />
          <span>Real-time Image Classification Model</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Waste Image Detection
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Upload or drag-and-drop any municipal waste photograph. Our deep learning model classifies the item, 
          segregates it into <strong>Wet</strong>, <strong>Dry</strong>, or <strong>Metal</strong> streams, and generates verified circular recycling workflows.
        </p>
      </div>

      {/* Main Upload & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Drag & Drop Zone + Sample Picker */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-eco-500/20 relative overflow-hidden">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
              <span>Upload Waste Image</span>
              <span className="text-xs font-semibold text-slate-500">JPG, JPEG, PNG</span>
            </h2>

            {/* Dropzone Area */}
            {!previewUrl ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-eco-500 dark:hover:border-eco-400 rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all bg-slate-50/50 dark:bg-charcoal-900/50 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-eco-500/10 text-eco-600 dark:text-eco-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                  Drag and drop your image here
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  or click to browse from your device
                </p>

                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs shadow-sm border border-slate-200 dark:border-slate-700 group-hover:bg-eco-500 group-hover:text-white transition-colors">
                  <Camera className="w-4 h-4" />
                  <span>Choose Image File</span>
                </div>
              </div>
            ) : (
              /* Image Preview with Radar Scan Effect */
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-black/5 dark:bg-black/40">
                <img 
                  src={previewUrl} 
                  alt="Waste to classify" 
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />

                {/* Radar Scanning Beam Animation during processing */}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-eco-500/20 pointer-events-none flex flex-col justify-between overflow-hidden">
                    <div className="w-full h-1.5 bg-gradient-to-r from-transparent via-eco-400 to-transparent shadow-[0_0_15px_#22c55e] scan-beam"></div>
                    <div className="p-4 bg-slate-900/80 backdrop-blur-md text-white text-center flex items-center justify-center gap-2 text-xs font-mono">
                      <RefreshCw className="w-4 h-4 text-eco-400 animate-spin" />
                      <span>Deep Feature Tensor Extraction In Progress...</span>
                    </div>
                  </div>
                )}

                {/* Remove & Replace Floating Controls */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    onClick={handleReset}
                    disabled={isAnalyzing}
                    title="Remove Image"
                    className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-rose-600 text-white backdrop-blur-md shadow-lg transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                    title="Replace Image"
                    className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-eco-600 text-white backdrop-blur-md shadow-lg transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Hidden File Input */}
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/jpeg,image/jpg,image/png,image/webp" 
              onChange={handleFileInput}
              className="hidden" 
            />

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Analyze Action Button */}
            {previewUrl && !result && (
              <div className="mt-6">
                <button
                  onClick={() => runAnalysis()}
                  disabled={isAnalyzing}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-eco-600 to-emerald-600 hover:from-eco-500 hover:to-emerald-500 text-white font-bold text-sm shadow-xl shadow-eco-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Running Deep Learning Inference...</span>
                    </>
                  ) : (
                    <>
                      <ScanLine className="w-5 h-5" />
                      <span>Classify Waste Material Now</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* 1-Click Sample Test Images Shelf */}
          <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-eco-500" />
                <span>Instant 1-Click Test Samples</span>
              </h3>
              <span className="text-[11px] text-slate-400">Click any card to test</span>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For evaluation convenience, pick from authentic waste items across all three segregation streams:
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-1">
              {SAMPLE_IMAGES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  disabled={isAnalyzing}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-eco-500 transition-all aspect-square p-1 bg-white/40 dark:bg-slate-800/40 hover:scale-105 active:scale-95 disabled:opacity-50"
                  title={sample.name}
                >
                  <img 
                    src={sample.url} 
                    alt={sample.name} 
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5 opacity-90 group-hover:opacity-100">
                    <span className="text-[9px] font-bold text-white leading-tight line-clamp-1">
                      {sample.name.split(' ')[0]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: AI Analysis Results Card */}
        <div className="lg:col-span-6 space-y-6">
          
          {!result && !isAnalyzing ? (
            /* Empty State */
            <div className="glass-card p-10 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center flex flex-col items-center justify-center min-h-[460px] space-y-4">
              <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
                <ScanLine className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">
                Awaiting Waste Image Input
              </h3>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                Upload a photograph from the left or choose any 1-click test sample. 
                The deep learning model will isolate material boundaries and classify waste category in real time.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 font-mono">
                <span>• 12 Material Classes</span>
                <span>• Strict 3 Segregation Streams</span>
              </div>
            </div>
          ) : isAnalyzing ? (
            /* Loading State */
            <div className="glass-card p-10 rounded-3xl border border-eco-500/20 text-center flex flex-col items-center justify-center min-h-[460px] space-y-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-eco-500/20 border-t-eco-500 animate-spin flex items-center justify-center"></div>
                <ScanLine className="w-8 h-8 text-eco-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                  Analyzing Waste Item...
                </h3>
                <p className="text-xs text-slate-500 max-w-sm">
                  Pre-processing RGB tensors (224x224x3) & computing MobileNetV2 Softmax distribution...
                </p>
              </div>
            </div>
          ) : result.is_uncertain ? (
            /* Uncertain Object Warning Result */
            <div className="glass-card p-8 rounded-3xl border-2 border-amber-500/40 space-y-6 bg-amber-500/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    Low Confidence Detection
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    Uncertain / Unidentified Object
                  </h3>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    <span>Model Confidence: {result.confidence}% (Below 42% Threshold)</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-amber-500/30 text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
                <p className="font-semibold text-slate-900 dark:text-white">
                  Why did this happen?
                </p>
                <p>{result.message}</p>
              </div>

              {/* Manual Segregation Guidance */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Recommended Manual Segregation Steps:
                </h4>
                <div className="space-y-2 text-xs">
                  {result.disposal_instructions?.map((inst, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/70">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-slate-700 dark:text-slate-300">{inst}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
                >
                  Try Another Image
                </button>
                <button
                  onClick={() => setActiveTab('segregation')}
                  className="text-xs font-bold text-eco-600 dark:text-eco-400 hover:underline flex items-center gap-1"
                >
                  <span>Consult Category Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Full Confident Detection Result Card */
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-eco-500/30 space-y-6 shadow-xl relative overflow-hidden animate-fadeIn">
              
              {/* Category Glow Backing */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-eco-500/10 via-emerald-400/5 to-transparent rounded-full blur-2xl -z-10"></div>

              {/* Detected Material Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800 pb-6">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-eco-600 dark:text-eco-400">
                      Identified Material
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-eco-500/10 text-eco-600 dark:text-eco-400 border border-eco-500/20">
                      AI Verified
                    </span>
                    {result.glass_sub_type && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 flex items-center gap-1">
                        🔵 Glass Material
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {result.glass_sub_type ? result.glass_display_label || 'Glass Waste' : result.detected_material}
                  </h3>
                  {result.glass_sub_type && (
                    <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mt-0.5">
                      Identified as: {result.detected_material}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 mt-1">
                    {result.recyclability_type}
                  </p>
                </div>

                {/* Confidence Gauge */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-100/70 dark:bg-slate-800/70 border border-slate-200/50 dark:border-slate-700/50 shrink-0">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90">
                      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="3" className="text-slate-200 dark:text-slate-700 fill-none" />
                      <circle 
                        cx="24" cy="24" r="20" 
                        stroke="currentColor" 
                        strokeWidth="3.5" 
                        strokeDasharray="125.6"
                        strokeDashoffset={125.6 - (125.6 * result.confidence) / 100}
                        strokeLinecap="round"
                        className="text-eco-500 fill-none transition-all duration-1000 ease-out" 
                      />
                    </svg>
                    <span className="absolute text-[11px] font-black text-slate-800 dark:text-slate-200">
                      {Math.round(result.confidence)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Confidence</span>
                    <span className="text-xs font-bold text-eco-600 dark:text-eco-400">High Match</span>
                  </div>
                </div>
              </div>

              {/* Strict 3-Way Category Card */}
              {(() => {
                const styles = getCategoryStyles(result.category_code);
                const CatIcon = styles.icon;
                return (
                  <div className={`p-4 rounded-2xl border ${styles.badge} flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/80 dark:bg-charcoal-900/80 flex items-center justify-center shadow-sm">
                        <CatIcon className="w-5 h-5 text-eco-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold tracking-wider uppercase opacity-75">
                          Assigned Stream
                        </span>
                        <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {result.category}
                        </h4>
                        {result.glass_sub_type && (
                          <span className="text-[10px] font-semibold text-cyan-600 dark:text-cyan-400">
                            🔵 Specifically identified as {result.detected_material}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/80 dark:bg-slate-900/80 shadow-sm border border-current">
                      {styles.colorName}
                    </span>
                  </div>
                );
              })()}

              {/* Tabbed Advisory Switcher */}
              <div className="space-y-4">
                <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 text-xs font-bold">
                  <button
                    onClick={() => setActiveTabSub('recycling')}
                    className={`pb-2.5 transition-colors relative flex items-center gap-1.5 ${
                      activeTabSub === 'recycling'
                        ? 'text-eco-600 dark:text-eco-400'
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <Recycle className="w-4 h-4" />
                    <span>Recycling Opportunities</span>
                    {activeTabSub === 'recycling' && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-eco-500 rounded-full"></span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTabSub('disposal')}
                    className={`pb-2.5 transition-colors relative flex items-center gap-1.5 ${
                      activeTabSub === 'disposal'
                        ? 'text-eco-600 dark:text-eco-400'
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Disposal Instructions</span>
                    {activeTabSub === 'disposal' && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-eco-500 rounded-full"></span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTabSub('eco')}
                    className={`pb-2.5 transition-colors relative flex items-center gap-1.5 ${
                      activeTabSub === 'eco'
                        ? 'text-eco-600 dark:text-eco-400'
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <Globe2 className="w-4 h-4" />
                    <span>Eco Impact</span>
                    {activeTabSub === 'eco' && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-eco-500 rounded-full"></span>
                    )}
                  </button>
                </div>

                {/* Tab 1: Recycling Possibilities */}
                {activeTabSub === 'recycling' && (
                  <div className="space-y-2.5">
                    {result.recycling_possibilities?.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/70 border border-slate-200/50 dark:border-slate-700/50">
                        <Recycle className="w-4 h-4 text-eco-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: Disposal Instructions */}
                {activeTabSub === 'disposal' && (
                  <div className="space-y-2.5">
                    {result.disposal_instructions?.map((inst, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/70 border border-slate-200/50 dark:border-slate-700/50">
                        <span className="w-5 h-5 rounded-full bg-eco-500/10 text-eco-600 dark:text-eco-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{inst}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 3: Eco Impact & Carbon Offset */}
                {activeTabSub === 'eco' && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1">
                      <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4" />
                        <span>Carbon Footprint Offset:</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{result.eco_impact?.carbon_reduction}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs space-y-1">
                      <div className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>Landfill Decomposition Timeline:</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{result.eco_impact?.degradation_time}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-xs space-y-1">
                      <div className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" />
                        <span>Circular Economy Tip:</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{result.eco_impact?.circular_tip}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/60 dark:border-slate-800">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
                >
                  Scan Another Waste Item
                </button>

                <button
                  onClick={() => setActiveTab('history')}
                  className="w-full sm:w-auto text-xs font-bold text-eco-600 dark:text-eco-400 hover:underline flex items-center justify-center gap-1"
                >
                  <span>View in Database History</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
