import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Loader2, ArrowRight, Check } from 'lucide-react';

interface GeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GeneratorModal: React.FC<GeneratorModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'input' | 'loading' | 'preview'>('input');
  const [prompt, setPrompt] = useState('');
  const [loadingText, setLoadingText] = useState('Initializing AI...');

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
        setStep('input');
        setPrompt('');
    }
  }, [isOpen]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setStep('loading');
    
    // Simulate AI steps
    const steps = [
        "Analyzing your business niche...",
        "Selecting color palette...",
        "Generating professional copy...",
        "Designing responsive layout...",
        "Finalizing assets..."
    ];

    let i = 0;
    const interval = setInterval(() => {
        setLoadingText(steps[i]);
        i++;
        if (i >= steps.length) {
            clearInterval(interval);
            setTimeout(() => setStep('preview'), 800);
        }
    }, 800);
  };

  const handleViewPlans = (e: React.MouseEvent) => {
      e.preventDefault();
      onClose();
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-900">AI Website Builder</span>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Content */}
            <div className="p-8">
                {step === 'input' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Describe your dream website</h2>
                        <p className="text-slate-600 mb-6">Tell us about your business, portfolio, or idea. Our AI will handle the rest.</p>
                        
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none mb-6 text-slate-900 placeholder:text-slate-400"
                            placeholder="e.g. A luxury pet grooming salon in Chicago called 'Paws & Relax'. We need a booking system and a gallery of happy dogs."
                        />

                        <button
                            onClick={handleGenerate}
                            disabled={!prompt.trim()}
                            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
                        >
                            <Sparkles className="w-5 h-5" />
                            Generate Website
                        </button>
                    </motion.div>
                )}

                {step === 'loading' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-8">
                        <div className="relative w-24 h-24 mb-8">
                            <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{loadingText}</h3>
                        <p className="text-slate-500">This usually takes about 10 seconds...</p>
                    </motion.div>
                )}

                {step === 'preview' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                         <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                            <Check className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Website Ready!</h2>
                        <p className="text-slate-600 mb-8">We've generated a complete structure, copy, and design based on your description.</p>
                        
                        <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-lg mb-8 group h-48 bg-slate-100">
                            <img src="https://picsum.photos/800/400?random=5" alt="Website Preview" className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-slate-900/10" />
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setStep('input')} className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors">
                                Edit Idea
                            </button>
                            <a href="#pricing" onClick={handleViewPlans} className="flex-1 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                                View Plans to Launch
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>
                )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GeneratorModal;