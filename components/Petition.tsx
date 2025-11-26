import React, { useState, useEffect } from 'react';

const Petition: React.FC = () => {
  // Simulate initial load of signatures
  const initialSignatures = 843291;
  const goal = 1000000;
  
  const [signatures, setSignatures] = useState(initialSignatures);
  const [hasSigned, setHasSigned] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', country: '' });
  const [loading, setLoading] = useState(false);

  // Animate signature count slightly on mount for "live" feel
  useEffect(() => {
    const interval = setInterval(() => {
        if (!hasSigned) {
            setSignatures(prev => prev + Math.floor(Math.random() * 2)); // Randomly add 0 or 1 signature
        }
    }, 3000);
    return () => clearInterval(interval);
  }, [hasSigned]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSignatures(prev => prev + 1);
      setHasSigned(true);
      setLoading(false);
    }, 1500);
  };

  const progressPercentage = Math.min((signatures / goal) * 100, 100);

  return (
    <section id="petition" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#d6d3d1 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
            <span className="text-saffron-500 font-bold tracking-widest uppercase text-sm">Join the Movement</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-6">Make it the 8th Wonder</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            The Kailasa Temple is an engineering miracle that rivals the Pyramids and the Taj Mahal. Help us gain global recognition for this forgotten masterpiece.
          </p>
        </div>

        <div className="bg-stone-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-stone-700">
            {/* Progress Bar */}
            <div className="mb-10">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-3xl font-bold text-white">{signatures.toLocaleString()} <span className="text-lg font-normal text-stone-400">Signatures</span></span>
                    <span className="text-stone-400">Goal: {goal.toLocaleString()}</span>
                </div>
                <div className="w-full bg-stone-700 rounded-full h-4 overflow-hidden">
                    <div 
                        className="bg-gradient-to-r from-saffron-600 to-saffron-500 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>

            {!hasSigned ? (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1">
                        <label className="block text-stone-400 text-sm font-bold mb-2">Full Name</label>
                        <input 
                            required
                            type="text" 
                            className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-saffron-500 transition-colors"
                            placeholder="Suresh Kumar"
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-stone-400 text-sm font-bold mb-2">Email Address</label>
                        <input 
                            required
                            type="email" 
                            className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-saffron-500 transition-colors"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                        <label className="block text-stone-400 text-sm font-bold mb-2">Country</label>
                        <input 
                            required
                            type="text" 
                            className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-saffron-500 transition-colors"
                            placeholder="India"
                            value={formData.country}
                            onChange={e => setFormData({...formData, country: e.target.value})}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-2 mt-4">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`w-full bg-saffron-600 hover:bg-saffron-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 ${loading ? 'opacity-70 cursor-wait' : ''}`}
                        >
                            {loading ? 'Signing...' : 'Sign Petition Now'}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="text-center py-10 animate-fade-in">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Thank you for your support!</h3>
                    <p className="text-stone-400">Your voice helps preserve and honor history.</p>
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default Petition;