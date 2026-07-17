import React, { useState } from 'react';
import heroImage from '../hero.jpeg';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [likes, setLikes] = useState(1284);
  const [hasLiked, setHasLiked] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  const toggleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setHasLiked(!hasLiked);
  };

  return (
    <div className="min-h-screen bg-[#040d0a] text-[#e6f4ee] font-sans selection:bg-emerald-800 selection:text-emerald-100 overflow-x-hidden relative">
      {/* Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-emerald-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[-100px] w-[600px] h-[600px] rounded-full bg-green-950/15 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[20%] w-[500px] h-[500px] rounded-full bg-emerald-950/10 blur-[130px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-[#040d0a]/80 backdrop-blur-lg border-b border-[#0f2c20]/60 px-6 py-4 transition-all">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer group">
            <div className="bg-[#10b981] text-slate-950 p-2 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
              🍃
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 via-green-300 to-amber-300 bg-clip-text text-transparent tracking-tight">
              EcoQuest<span className="text-emerald-400 font-extrabold text-[12px] align-super tracking-normal">AI</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#addac4]">
            <a href="#hero" className="hover:text-emerald-400 transition-colors">Home</a>
            <a href="#preview" className="hover:text-emerald-400 transition-colors">Mission Core</a>
            <a href="#features" className="hover:text-emerald-400 transition-colors">AI Perks</a>
            <a href="#cta" className="hover:text-emerald-400 transition-colors">Join Hub</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLike}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                hasLiked
                  ? 'bg-rose-950/30 border-rose-500/50 text-rose-300'
                  : 'bg-emerald-950/30 border-emerald-800/40 text-emerald-300 hover:border-emerald-600/50'
              }`}
            >
              ❤️ {likes}
            </button>
            <a
              href="#cta"
              className="hidden sm:inline-flex rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5  py-2 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              Join Eco Force
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-800/40 bg-emerald-950/20 text-[#60e0a5] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
              Next-Gen Environmental RPG Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Sustain the Planet <br />
              <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                One Quest at a Time.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#addac4]/80 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Step into an immersive virtual ecosystem where your choices, gameplay, and learning translate directly into real-world environmental awareness. Track migration, recycle waste, and gain elite badges.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#cta"
                className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-emerald-400 via-emerald-300 to-green-500 px-8 py-4 text-sm font-extrabold text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] hover:scale-[1.02] active:scale-95 transition-all text-center"
              >
                🌍 Launch Operations Hub
              </a>
              <a
                href="#preview"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-emerald-800/40 bg-emerald-950/20 px-8 py-4 text-sm text-[#addac4] font-bold hover:bg-emerald-950/40 active:scale-95 transition-all hover:border-emerald-600/60"
              >
                🔍 Analyze Mission Core
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#0f2c20]/40 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="text-2xl font-black text-white">125K+</div>
                <div className="text-[11px] text-[#addac4]/60 uppercase tracking-widest font-semibold mt-1">Rangers Active</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">98%</div>
                <div className="text-[11px] text-[#addac4]/60 uppercase tracking-widest font-semibold mt-1">Success Rating</div>
              </div>
              <div>
                <div className="text-2xl font-black text-white">14+</div>
                <div className="text-[11px] text-[#addac4]/60 uppercase tracking-widest font-semibold mt-1">Micro Missions</div>
              </div>
            </div>
          </div>

          {/* Right Hero Image Column */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            {/* Soft decorative light flares behind image */}
            <div className="absolute inset-0 bg-emerald-800/10 rounded-[3rem] blur-[80px] -z-10" />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#10b981]/5 rounded-full blur-[60px]" />

            {/* Glassmorphic Image Container */}
            <div className="relative w-full max-w-[480px] p-3 bg-gradient-to-b from-[#0f2a1e] to-[#040e0a] rounded-[2rem] border border-emerald-900/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              {/* Image Frame */}
              <div className="relative aspect-video sm:aspect-square md:h-[400px] w-full rounded-2xl overflow-hidden shadow-inner">
                {/* Hero Image */}
                <img
                  src={heroImage}
                  alt="EcoQuest Hero Landscape"
                  className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-[1200ms]"
                />
                
                {/* Glassy overlay info banner */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#040d0a]/75 backdrop-blur-md border border-emerald-900/50 rounded-xl p-3.5 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-widest">Active Operations Zone</div>
                    <div className="text-xs font-semibold text-white">Zone 01: Eco Forests</div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-500/25 border border-emerald-500/40 px-2 py-0.5 rounded-full text-[10px] text-emerald-300 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    Live Map
                  </div>
                </div>
              </div>

              {/* Float Badge */}
              <div className="absolute top-6 right-6 bg-[#040d0a]/80 backdrop-blur-md border border-emerald-900/50 px-3 py-1.5 rounded-full text-[11px] text-amber-300 font-bold shadow-lg flex items-center gap-1.5">
                🏆 Level 5 Elite Approved
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section id="preview" className="py-20 border-t border-[#0f2c20]/40 bg-[#030907]/90 relative">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs text-emerald-400 font-extrabold uppercase tracking-widest">Mission Core</h2>
            <p className="text-3xl font-bold text-white tracking-tight">Interactive Challenges for Future Rangers</p>
            <p className="text-sm text-[#addac4]/70">Explore gameplay aspects designed to teach and engage. Every activity contributes to ecological progress.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Item 1 */}
            <div className="p-8 rounded-2xl bg-[#05110d]/80 border border-emerald-950/60 hover:border-emerald-800/40 shadow-lg relative group transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-800/30 flex items-center justify-center text-2xl mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                🗑️
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Smart Sorting</h3>
              <p className="text-xs text-[#addac4]/70 leading-relaxed">Sort trash dynamic modules. Learn about organic, recyclable, and hazardous waste categories dynamically.</p>
            </div>

            {/* Item 2 */}
            <div className="p-8 rounded-2xl bg-[#05110d]/80 border border-emerald-950/60 hover:border-emerald-800/40 shadow-lg relative group transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-800/30 flex items-center justify-center text-2xl mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                🦅
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Habitat Restores</h3>
              <p className="text-xs text-[#addac4]/70 leading-relaxed">Map migratory routes, plant digital forests, and preserve natural parks from harmful developers.</p>
            </div>

            {/* Item 3 */}
            <div className="p-8 rounded-2xl bg-[#05110d]/80 border border-emerald-950/60 hover:border-emerald-800/40 shadow-lg relative group transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-800/30 flex items-center justify-center text-2xl mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                🔋
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Clean Energy Hub</h3>
              <p className="text-xs text-[#addac4]/70 leading-relaxed">Optimize solar grids and build modern wind farms to deliver zero-carbon energy to cities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 bg-[#040d0a] relative">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <span className="text-xs text-amber-300 font-extrabold uppercase tracking-widest">Premium Perk System</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Empowered with AI <br />
                Coaching Buddies
              </h2>
              <p className="text-[#addac4]/80 text-sm leading-relaxed font-light">
                Meet Sprout, your AI environmental guide. Sprout assists with quest tips, reviews your decisions in real time, and helps you optimize your resource efficiency.
              </p>
              
              <ul className="space-y-3.5 text-xs text-[#addac4]/90 font-medium">
                <li className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">✓</span>
                  Customized Ranger Avatar & outfit unlocks.
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">✓</span>
                  Dynamic leaderboard tracking and XP multipliers.
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">✓</span>
                  Parent portal to review kid's environmental knowledge.
                </li>
              </ul>
            </div>

            {/* Decorative Card Stack */}
            <div className="relative p-6 rounded-3xl bg-gradient-to-r from-emerald-950/30 to-green-950/20 border border-emerald-900/40 shadow-2xl flex flex-col justify-center space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#0f2c20]/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-lg">🤖</div>
                  <div>
                    <h4 className="text-xs font-bold text-white">AI Sprout</h4>
                    <p className="text-[10px] text-emerald-400 font-semibold">Online & Ready</p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-900/50 border border-emerald-800/60 text-emerald-300 px-2 py-0.5 rounded-full">Assistant</span>
              </div>
              <p className="text-xs italic text-[#addac4]/80">
                "Welcome back Ranger! We noticed the shoreline needs cleanup of recyclable plastics. Set up our collection drone to earn a bonus 50 XP today!"
              </p>
              <div className="flex items-center justify-between text-[11px] text-[#addac4]/60 font-semibold">
                <span>⏱️ Live Response (0.2s)</span>
                <span className="text-emerald-400">⚡ Direct Link</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section id="cta" className="py-24 bg-[#030907] relative border-t border-[#0f2c20]/40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="mx-auto max-w-4xl px-6 text-center space-y-8 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Ready to Claim Your <br />
            Ranger Badge?
          </h2>
          <p className="text-sm text-[#addac4]/80 max-w-md mx-auto leading-relaxed">
            Enter your operational email to lock in early beta access coordinates and start your EcoQuest adventure immediately after deployment.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ranger@gmail.com"
              required
              className="flex-1 bg-[#040d0a] border border-emerald-900/60 rounded-xl px-4 py-3.5 text-xs text-white placeholder-emerald-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-xs transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)] flex items-center justify-center gap-1.5"
            >
              📥 Secure Direct Access
            </button>
          </form>

          {subscribed && (
            <div className="text-xs text-emerald-400 font-semibold animate-fade-in">
              🎉 Access instructions sent to your coordinate! Check your inbox.
            </div>
          )}

          {/* User Sign-up List Visual */}
          <div className="pt-6 flex flex-col items-center gap-3">
            <div className="flex -space-x-3">
              <span className="w-8 h-8 rounded-full border border-emerald-950 bg-amber-600 flex items-center justify-center text-xs">🤠</span>
              <span className="w-8 h-8 rounded-full border border-emerald-950 bg-indigo-650 flex items-center justify-center text-xs">🤖</span>
              <span className="w-8 h-8 rounded-full border border-emerald-950 bg-teal-600 flex items-center justify-center text-xs">🐼</span>
              <span className="w-8 h-8 rounded-full border border-emerald-950 bg-rose-650 flex items-center justify-center text-xs">🦊</span>
            </div>
            <div className="text-[11px] text-[#addac4]/60">
              Join <span className="text-[#60e0a5] font-extrabold">125,680+</span> world-saving rangers now
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#0f2c20]/20 bg-[#040d0a] py-12 text-center text-xs text-[#addac4]/40 font-medium">
        <div className="mx-auto max-w-6xl px-6 space-y-4">
          <div className="flex justify-center space-x-6">
            <a href="#hero" className="hover:text-emerald-400 transition-colors">Home</a>
            <a href="#preview" className="hover:text-emerald-400 transition-colors">Core Systems</a>
            <a href="#features" className="hover:text-emerald-400 transition-colors">AI Perks</a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} EcoQuest AI. Initiated for global preservation design.
          </div>
        </div>
      </footer>
    </div>
  );
}

