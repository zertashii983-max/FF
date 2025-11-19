import React, { useState } from 'react';
import { Zap, Shield, Heart, User, Info, Sparkles } from 'lucide-react';
import LiveFeed from './components/LiveFeed';
import PaymentModal from './components/PaymentModal';
import { PACKAGES } from './constants';
import { Package, LiveFeedItem } from './types';

function App() {
  const [selectedPackage, setSelectedPackage] = useState<Package>(PACKAGES[0]);
  const [uid, setUid] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recentPurchase, setRecentPurchase] = useState<LiveFeedItem | null>(null);

  const handleClaim = () => {
    // Basic validation
    if (!uid || uid.length < 8 || !/^\d+$/.test(uid)) {
      alert('Please enter a valid Free Fire UID (8-12 digits)');
      return;
    }
    setIsModalOpen(true);
  };

  const handlePaymentSuccess = (tid: string) => {
    setIsModalOpen(false);
    alert(`Success! Order #${tid.slice(-6)} has been placed for UID ${uid}. Delivery started.`);
    
    // Add to live feed
    setRecentPurchase({
      id: Math.random().toString(36).substr(2, 9),
      username: `UID_${uid.slice(0,4)}***`,
      region: 'PK',
      amount: selectedPackage.amount,
      timestamp: 'Just now',
      avatarChar: uid.charAt(0),
    });
    
    setUid('');
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-x-hidden pb-20">
      {/* Decorative Background Elements */}
      <div className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Navbar */}
      <nav className="border-b border-slate-800/60 bg-[#020617]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
              <Zap size={20} fill="currentColor" />
            </div>
            <span className="font-black text-xl tracking-tight text-white">
              FF<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">LIKERS</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <span className="flex items-center gap-1.5"><Shield size={14} className="text-emerald-500" /> 100% Safe</span>
            <span className="flex items-center gap-1.5"><User size={14} className="text-blue-500" /> No Password</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 mt-8 md:mt-12">
        
        {/* Hero Section */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold mb-6 animate-pulse-slow">
            <Sparkles size={12} />
            <span>INSTANT DELIVERY ACTIVE</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            Boost Your Profile With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500">Real Likes</span>
          </h1>
          <p className="text-slate-400 text-lg">
            The safest SMM panel for Free Fire. No login required, just use your UID. 
            Orders start processing instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT: Action Card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-yellow-500" />
              
              {/* Input Section */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-300 mb-2 ml-1">Enter Free Fire UID</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                  <input 
                    type="text" 
                    inputMode="numeric"
                    placeholder="e.g. 123456789"
                    value={uid}
                    onChange={(e) => setUid(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white font-mono placeholder:text-slate-600 focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2 ml-1">
                  Make sure your profile is public before ordering.
                </p>
              </div>

              {/* Package Selection */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-300 mb-3 ml-1">Select Package</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`relative p-4 rounded-xl border transition-all duration-200 text-left group
                        ${selectedPackage.id === pkg.id 
                          ? 'bg-orange-500/10 border-orange-500 ring-1 ring-orange-500/50' 
                          : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                        }`}
                    >
                      {selectedPackage.id === pkg.id && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                          SELECTED
                        </div>
                      )}
                      <div className="flex flex-col h-full justify-between">
                         <div>
                           <div className={`text-sm font-medium mb-1 ${selectedPackage.id === pkg.id ? 'text-orange-400' : 'text-slate-400'}`}>
                             {pkg.label}
                           </div>
                           <div className="text-2xl font-black text-white flex items-center gap-1">
                             {pkg.amount} <Heart size={18} className="text-red-500 fill-red-500" />
                           </div>
                         </div>
                         <div className="mt-4 pt-3 border-t border-slate-800/50 flex justify-between items-end">
                            <span className="text-xs text-slate-500">Price</span>
                            <span className="text-lg font-bold text-white">{pkg.price}</span>
                         </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <button 
                onClick={handleClaim}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 transform hover:translate-y-[-2px] transition-all duration-200 flex items-center justify-center gap-2 text-lg"
              >
                <Zap size={22} fill="currentColor" />
                CLAIM {selectedPackage.amount} LIKES NOW
              </button>
            </div>

             {/* Info Grid */}
             <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { title: "No Password", desc: "We only need your UID.", icon: <User className="text-blue-400" /> },
                  { title: "Instant Start", desc: "System processes automatically.", icon: <Zap className="text-yellow-400" /> },
                  { title: "Safe & Secure", desc: "No ban risk guaranteed.", icon: <Shield className="text-emerald-400" /> },
                ].map((feat, i) => (
                  <div key={i} className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl">
                    <div className="mb-2">{feat.icon}</div>
                    <div className="font-bold text-white text-sm">{feat.title}</div>
                    <div className="text-xs text-slate-500">{feat.desc}</div>
                  </div>
                ))}
             </div>
          </div>

          {/* RIGHT: Sidebar / Live Feed */}
          <div className="space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-white">Live Activity</h3>
                  <p className="text-xs text-slate-500">Real-time order processing</p>
                </div>
                <div className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>
              <div className="relative">
                 {/* Fade at bottom of list */}
                 <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-slate-900/80 to-transparent z-10 pointer-events-none" />
                 <LiveFeed newItem={recentPurchase} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-5 text-center">
               <Info size={32} className="mx-auto text-slate-500 mb-3" />
               <h4 className="text-white font-bold mb-2">Need Help?</h4>
               <p className="text-xs text-slate-400 mb-4">
                 If your likes haven't arrived within 10 minutes, please check your UID and try again or contact support.
               </p>
               <a href="#" className="text-xs font-bold text-orange-500 hover:text-orange-400 transition-colors">Contact Support &rarr;</a>
            </div>
          </div>

        </div>
      </main>
      
      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-8 text-center">
        <p className="text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} FFLikers SMM Panel. Not affiliated with Garena Free Fire.
        </p>
      </footer>

      <PaymentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPackage={selectedPackage}
        uid={uid}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

export default App;