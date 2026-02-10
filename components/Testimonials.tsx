import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      body: 'I was skeptical about AI websites, but the result blew me away. It looked better than the site I paid an agency $5k for last year.',
      author: {
        name: 'Sarah Chen',
        handle: 'Founder, EcoBloom',
        imageUrl: 'https://picsum.photos/100/100?random=10',
      },
    },
    {
      body: 'The unlimited customization on the Studio Plan is a game changer. I tweak my landing pages daily based on analytics, and it takes seconds.',
      author: {
        name: 'Marcus Rodriguez',
        handle: 'Marketing Director, TechFlow',
        imageUrl: 'https://picsum.photos/100/100?random=11',
      },
    },
    {
      body: 'WebGenius AI helped me launch my portfolio in under an hour. I got my first freelance client the very next day. Absolutely worth it.',
      author: {
        name: 'Emily Watson',
        handle: 'Freelance Designer',
        imageUrl: 'https://picsum.photos/100/100?random=12',
      },
    },
  ];

  return (
    <div className="bg-slate-50 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-600 uppercase">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by modern founders
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author.handle} className="flex flex-col justify-between bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-100">
                <div>
                    <Quote className="h-8 w-8 text-indigo-200 mb-4" />
                    <p className="text-lg leading-7 text-slate-700 italic">
                    "{testimonial.body}"
                    </p>
                </div>
                <div className="mt-8 flex items-center gap-x-4">
                  <img className="h-12 w-12 rounded-full bg-slate-50 object-cover ring-2 ring-white" src={testimonial.author.imageUrl} alt="" />
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.author.name}</div>
                    <div className="text-sm leading-6 text-slate-500">{testimonial.author.handle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;