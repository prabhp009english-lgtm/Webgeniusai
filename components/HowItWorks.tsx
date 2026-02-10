import React from 'react';
import { Store, Laptop, Rocket, ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Headline */}
        <div className="mx-auto max-w-2xl text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-4 font-sans"
          >
            Get Your Website in <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">3 Easy Steps 🚀</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-xl leading-8 text-slate-600 font-medium"
          >
            No coding. No hassle. Just your website live fast.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 -z-10"></div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                
                {/* Step 1: Choose Your Niche */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative flex flex-col items-center text-center group"
                >
                    <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-base z-20 shadow-lg border-4 border-white">1</div>
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-50 mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 shadow-xl shadow-blue-100">
                        <Store className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Choose Your Niche</h3>
                    <p className="text-base leading-relaxed text-slate-600 px-4 mb-6">
                        Tell us your business type and what you want your website to look like. From shops to coaching centres—we’ve got you covered!
                    </p>
                    
                    {/* Visual: Dropdown */}
                    <div className="w-full max-w-[200px] bg-white border border-slate-200 rounded-lg shadow-sm p-3 text-left relative overflow-hidden">
                        <div className="text-xs text-slate-400 mb-1">Select Industry</div>
                        <div className="flex justify-between items-center text-slate-800 font-medium text-sm">
                            <span>Coffee Shop</span>
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                        </div>
                        <div className="absolute inset-0 bg-blue-500/5 pointer-events-none"></div>
                    </div>
                </motion.div>

                {/* Step 2: Get Logo + Website */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative flex flex-col items-center text-center group"
                >
                    <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-base z-20 shadow-lg border-4 border-white">2</div>
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-purple-50 mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 shadow-xl shadow-purple-100">
                        <Laptop className="h-10 w-10 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Get Logo + Website</h3>
                    <p className="text-base leading-relaxed text-slate-600 px-4 mb-6">
                        We create a professional website + logo for your business in minutes. Your site will look modern and trustworthy.
                    </p>

                     {/* Visual: Laptop Mockup */}
                     <div className="w-full max-w-[180px] aspect-[16/10] bg-slate-800 rounded-lg p-1 shadow-md relative">
                        <div className="w-full h-full bg-slate-100 rounded overflow-hidden relative">
                             <div className="w-full h-2 bg-slate-200"></div>
                             <div className="p-2 space-y-1">
                                 <div className="w-1/3 h-2 bg-slate-300 rounded"></div>
                                 <div className="w-full h-8 bg-purple-100 rounded"></div>
                                 <div className="flex gap-1">
                                     <div className="w-1/2 h-8 bg-slate-200 rounded"></div>
                                     <div className="w-1/2 h-8 bg-slate-200 rounded"></div>
                                 </div>
                             </div>
                        </div>
                     </div>
                </motion.div>

                {/* Step 3: Launch Instantly */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="relative flex flex-col items-center text-center group"
                >
                    <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-base z-20 shadow-lg border-4 border-white">3</div>
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-pink-50 mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 shadow-xl shadow-pink-100">
                        <Rocket className="h-10 w-10 text-pink-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Launch Instantly</h3>
                    <p className="text-base leading-relaxed text-slate-600 px-4 mb-6">
                        Approve your website and it goes live immediately. Need changes? With our premium plan, you can update it endlessly.
                    </p>

                     {/* Visual: Live Badge */}
                     <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
                         <div className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                         </div>
                         <span className="font-bold text-slate-700 text-sm">LIVE NOW</span>
                     </div>
                </motion.div>

            </div>
        </div>

        {/* Bottom CTA */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-20 text-center"
        >
            <a 
                href="#pricing"
                onClick={scrollToPricing}
                className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-all hover:scale-105 shadow-xl shadow-slate-300 group ring-4 ring-slate-100"
            >
                Start Your Website Now – Only ₹499 / ₹999
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
        </motion.div>

      </div>
    </div>
  );
};

export default HowItWorks;