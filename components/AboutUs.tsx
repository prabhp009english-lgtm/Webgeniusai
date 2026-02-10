import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
                    Democratizing the Web with Artificial Intelligence
                </h2>
                <p className="text-lg leading-8 text-slate-600 mb-6">
                    At WebGenius AI, we believe everyone deserves a world-class online presence, regardless of their technical skills or budget.
                </p>
                <p className="text-lg leading-8 text-slate-600 mb-8">
                    Founded in 2023 by a team of ex-Google engineers and award-winning designers, we set out to build an engine that understands not just code, but aesthetics, conversion optimization, and brand identity.
                </p>
                
                <div className="border-l-4 border-indigo-600 pl-6 my-8">
                    <p className="text-xl font-medium italic text-slate-800">
                        "Our mission is to empower 1 million entrepreneurs to launch their dream business by 2026."
                    </p>
                </div>
            </div>

            {/* Right Image/Grid */}
            <div className="relative">
                 <div className="grid grid-cols-2 gap-4">
                    <img 
                        src="https://picsum.photos/400/500?random=20" 
                        alt="Team working" 
                        className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
                    />
                    <img 
                        src="https://picsum.photos/400/500?random=21" 
                        alt="Office discussion" 
                        className="rounded-2xl shadow-lg w-full h-64 object-cover"
                    />
                    <img 
                        src="https://picsum.photos/400/500?random=22" 
                        alt="Design meeting" 
                        className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
                    />
                     <div className="bg-indigo-600 rounded-2xl shadow-lg w-full h-64 flex flex-col items-center justify-center text-white p-6 text-center">
                         <span className="text-5xl font-bold mb-2">50+</span>
                         <span className="text-sm uppercase tracking-wider opacity-80">Team Members</span>
                     </div>
                 </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default AboutUs;