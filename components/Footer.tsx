import React from 'react';
import { Sparkles, Twitter, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">
                WebGenius<span className="text-indigo-600">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Empowering creators and businesses with the world's most advanced AI website builder. Launch your dream today.
            </p>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Showcase</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Changelog</a></li>
            </ul>
          </div>

           {/* Links Column 2 */}
           <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Contact</a></li>
            </ul>
          </div>

           {/* Legal */}
           <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">
                &copy; {new Date().getFullYear()} WebGenius AI Inc. All rights reserved.
            </p>
            <div className="flex space-x-6">
                <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <Linkedin className="w-5 h-5" />
                </a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;