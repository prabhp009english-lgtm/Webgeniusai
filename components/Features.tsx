import React from 'react';
import { Zap, Layout, MonitorSmartphone, Sliders, Headset, ShieldCheck } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      name: 'Lightning Fast Delivery',
      description: 'Get a fully deployed website in under 5 minutes. No waiting for developers or designers.',
      icon: Zap,
    },
    {
      name: 'Professional AI Design',
      description: 'Our models are trained on award-winning designs to ensure your site looks premium and trustworthy.',
      icon: Layout,
    },
    {
      name: 'Fully Responsive',
      description: 'Every website is automatically optimized for mobile, tablet, and desktop screens perfectly.',
      icon: MonitorSmartphone,
    },
    {
      name: 'Easy Customization',
      description: 'Want to change something? Just tell the AI "Make the logo bigger" or "Change theme to dark mode".',
      icon: Sliders,
    },
    {
      name: '24/7 Expert Support',
      description: 'Our team of engineers and design experts are always available to help you with any issues.',
      icon: Headset,
    },
    {
      name: 'Secure & Reliable',
      description: 'Enterprise-grade hosting with SSL encryption included standard with every website.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-slate-50 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600 uppercase tracking-wide">Why Choose Us</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to succeed online
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
             We combine cutting-edge generative AI with rock-solid engineering to deliver the best website building experience in the world.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100">
                <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-slate-900 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Features;