import React from 'react';
import { Check } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (name: string, price: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-4xl">
          <h2 className="text-base font-semibold leading-7 text-indigo-600 uppercase tracking-wide">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Choose the right plan for you
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Transparent pricing with no hidden fees. Upgrade or cancel anytime.
          </p>
        </div>
        
        <div className="mt-16 grid max-w-lg grid-cols-1 gap-y-8 gap-x-8 mx-auto lg:max-w-none lg:grid-cols-2">
            
            {/* Lovable Plan */}
            <div className="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-slate-200 xl:p-10 hover:ring-indigo-200 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 id="tier-lovable" className="text-lg font-bold leading-8 text-slate-900">Lovable Plan</h3>
                  <div className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold leading-5 text-slate-600">Standard</div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">Perfect for individuals and small hobby projects.</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">₹499</span>
                  <span className="text-sm font-semibold leading-6 text-slate-600">/month</span>
                </p>
                <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    5 AI Website Generations
                  </li>
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    Basic Hosting Included
                  </li>
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    Analytics Dashboard
                  </li>
                  <li className="flex gap-x-3 text-slate-400">
                    <div className="h-6 w-5 flex-none flex items-center justify-center">
                         <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                    </div>
                    Limited Daily Changes (5/day)
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => onSelectPlan('Lovable Plan', '₹499')}
                className="mt-8 block w-full rounded-xl py-3 px-3 text-center text-sm font-semibold leading-6 text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 hover:bg-indigo-50 transition-all cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            {/* Google AI Studio Plan */}
            <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-8 ring-1 ring-slate-900 xl:p-10 shadow-xl relative overflow-hidden transform lg:scale-105 z-10">
               <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
              
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 id="tier-enterprise" className="text-lg font-bold leading-8 text-white">Google AI Studio Plan</h3>
                  <div className="rounded-full bg-indigo-500 px-2.5 py-1 text-xs font-semibold leading-5 text-white shadow-sm">Most Popular</div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">For serious businesses that need unlimited power.</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">₹999</span>
                  <span className="text-sm font-semibold leading-6 text-slate-300">/month</span>
                </p>
                <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-300">
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-400" aria-hidden="true" />
                    Unlimited Website Generations
                  </li>
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-400" aria-hidden="true" />
                    Priority Global Hosting (CDN)
                  </li>
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-400" aria-hidden="true" />
                    Advanced SEO Tools
                  </li>
                  <li className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-400" aria-hidden="true" />
                    <span className="font-semibold text-white">Unlimited</span> Daily Changes & Customization
                  </li>
                </ul>
              </div>
              <button 
                onClick={() => onSelectPlan('Google AI Studio Plan', '₹999')}
                className="mt-8 block w-full rounded-xl bg-indigo-600 py-3 px-3 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 transition-all cursor-pointer"
              >
                Buy Now
              </button>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Pricing;