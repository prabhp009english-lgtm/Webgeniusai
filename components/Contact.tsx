import React, { useState } from 'react';
import { Mail, Phone, MapPin, Twitter, Linkedin, Facebook, Send } from 'lucide-react';

const Contact: React.FC = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
            setFormState({ name: '', email: '', message: '' });
        }, 1000);
    };

    return (
        <div className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
                            Let's start a conversation
                        </h2>
                        <p className="text-lg text-slate-300 mb-10">
                            Have questions about our enterprise plans or need a custom solution? Our team is ready to help you build something amazing.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <Mail className="w-6 h-6 text-indigo-400 mt-1 mr-4" />
                                <div>
                                    <h3 className="text-white font-medium">Email Us</h3>
                                    <p className="text-slate-400">hello@webgenius.ai</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Phone className="w-6 h-6 text-indigo-400 mt-1 mr-4" />
                                <div>
                                    <h3 className="text-white font-medium">Call Us</h3>
                                    <p className="text-slate-400">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <MapPin className="w-6 h-6 text-indigo-400 mt-1 mr-4" />
                                <div>
                                    <h3 className="text-white font-medium">Visit Us</h3>
                                    <p className="text-slate-400">100 Innovation Dr, Tech City, CA 94000</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-white font-medium mb-4">Follow Us</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="bg-slate-800 p-3 rounded-full text-slate-400 hover:text-white hover:bg-indigo-600 transition-all">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="bg-slate-800 p-3 rounded-full text-slate-400 hover:text-white hover:bg-indigo-600 transition-all">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href="#" className="bg-slate-800 p-3 rounded-full text-slate-400 hover:text-white hover:bg-indigo-600 transition-all">
                                    <Facebook className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                        {isSubmitted ? (
                             <div className="h-full flex flex-col items-center justify-center text-center py-10">
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
                                    <Check className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                                <p className="text-slate-300">We'll get back to you within 24 hours.</p>
                                <button 
                                    onClick={() => setIsSubmitted(false)}
                                    className="mt-6 text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                                >
                                    Send another message
                                </button>
                             </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                                    <input 
                                        type="text" 
                                        id="name"
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                        placeholder="John Doe"
                                        value={formState.name}
                                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        id="email"
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                        placeholder="john@example.com"
                                        value={formState.email}
                                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                                    <textarea 
                                        id="message"
                                        rows={4}
                                        required
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                        placeholder="Tell us about your project..."
                                        value={formState.message}
                                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                                    ></textarea>
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-lg hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2"
                                >
                                    Send Message
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Simple check icon helper for internal use in this file
function Check(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    )
  }

export default Contact;