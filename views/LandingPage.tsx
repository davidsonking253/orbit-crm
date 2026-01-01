import React from 'react';
import { Rocket, Clock, Zap, Check, ArrowRight, Star, TrendingUp, Menu, Database, BarChart3, Crown } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface LandingPageProps {
  onGetStarted: () => void;
  onShowWaitlist: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onShowWaitlist }) => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Orbit</span>
              <span className="ml-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider rounded-full border border-indigo-100">BETA</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
              <button 
                onClick={onGetStarted}
                className="text-sm font-medium text-slate-900 hover:text-indigo-600 transition-colors"
              >
                Log In
              </button>
              <Button onClick={onGetStarted} size="sm" className="shadow-lg shadow-indigo-200">
                Get Started
              </Button>
            </div>
            <button className="md:hidden p-2 text-slate-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-indigo-50 blur-3xl opacity-50 pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-rose-50 blur-3xl opacity-50 pointer-events-none animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide mb-6 animate-fade-in shadow-sm hover:shadow-md transition-shadow cursor-default">
            <Star className="w-3 h-3 mr-1.5 fill-indigo-700" />
            Public Beta: AI Email Assistant
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
            Stop chasing clients. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 animate-gradient-x">Start closing loops.</span>
          </h1>
          
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
            The intelligent CRM for freelancers who hate CRMs. Track revenue, automate follow-ups, and never let a lead go cold again.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button onClick={onGetStarted} size="lg" className="h-14 px-8 text-lg rounded-xl shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition-all transform hover:-translate-y-1 relative overflow-hidden group">
              <span className="relative z-10 flex items-center">
                 Start Your Orbit
                 <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-shimmer"></div>
            </Button>
            <p className="text-sm text-slate-400 mt-4 sm:mt-0">No credit card required • Free forever plan</p>
          </div>

          {/* Hero UI Mockup Preview */}
          <div className="mt-16 relative mx-auto max-w-5xl perspective-container animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl ring-1 ring-slate-900/10 perspective-rotate transition-transform duration-700 hover:transform-none">
              <div className="bg-slate-800 rounded-xl overflow-hidden relative aspect-[16/9] border border-slate-700/50">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                   <div className="text-center">
                      <div className="w-20 h-20 bg-indigo-500 rounded-full mx-auto mb-4 blur-2xl opacity-20 animate-pulse"></div>
                   </div>
                </div>
                <div className="absolute top-10 left-10 right-10 bottom-0 bg-white rounded-t-xl shadow-2xl p-6">
                    <div className="flex gap-6 mb-8">
                       <div className="w-1/4 h-28 bg-white rounded-xl border border-slate-100 p-4 shadow-lg animate-float">
                          <div className="w-8 h-8 rounded-lg bg-rose-100 mb-3 flex items-center justify-center">
                             <Clock size={16} className="text-rose-500" />
                          </div>
                          <div className="w-16 h-4 bg-slate-100 rounded mb-2"></div>
                          <div className="w-8 h-6 bg-rose-50 text-rose-600 text-[10px] font-bold flex items-center justify-center rounded">Risk</div>
                       </div>
                       <div className="w-1/4 h-28 bg-white rounded-xl border border-slate-100 p-4 shadow-lg animate-float-delayed">
                          <div className="w-8 h-8 rounded-lg bg-indigo-100 mb-3 flex items-center justify-center">
                             <TrendingUp size={16} className="text-indigo-500" />
                          </div>
                          <div className="w-16 h-4 bg-slate-100 rounded mb-2"></div>
                          <div className="w-20 h-6 bg-slate-200 rounded"></div>
                       </div>
                       <div className="w-1/4 h-28 bg-slate-50 rounded-xl border border-slate-100 p-4 opacity-50"></div>
                       <div className="w-1/4 h-28 bg-slate-50 rounded-xl border border-slate-100 p-4 opacity-50"></div>
                    </div>
                    <div className="space-y-3">
                       <div className="h-16 w-full bg-slate-50 rounded-xl border border-slate-100 flex items-center px-4">
                          <div className="w-8 h-8 rounded-full bg-slate-200 mr-4"></div>
                          <div className="h-3 w-32 bg-slate-200 rounded"></div>
                       </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need. Nothing you don't.</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Orbit is designed to be invisible until you need it. It builds habits, not administrative work.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Smart Reminders</h3>
              <p className="text-slate-500 leading-relaxed">
                Orbit intelligently flags clients you haven't spoken to in a while, ensuring no relationship (or revenue) slips through the cracks.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Revenue Radar</h3>
              <p className="text-slate-500 leading-relaxed">
                Visualize your pipeline instantly. Assign revenue potential to every lead and see exactly how much money is "waiting on you."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-6 text-violet-600">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">AI Co-Pilot</h3>
              <p className="text-slate-500 leading-relaxed">
                Writer's block? Generate professional, context-aware follow-up emails in seconds using our integrated AI assistant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/Value */}
      <section id="pricing" className="py-24 bg-slate-900 text-white overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-violet-600 rounded-full blur-3xl opacity-20"></div>
         </div>

         <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Simple Pricing, Infinite Value</h2>
            <p className="text-indigo-200 text-lg mb-16 max-w-2xl mx-auto">
               We believe in proving value before asking for money. Start with our generous free plan and upgrade only when you scale.
            </p>

            <div className="grid md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
               
               {/* FREE PLAN */}
               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 flex flex-col relative overflow-hidden group hover:border-white/20 transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Rocket size={100} />
                  </div>
                  <div className="flex justify-between items-start mb-2 relative z-10">
                     <div>
                        <h3 className="text-2xl font-bold">Starter Orbit</h3>
                        <p className="text-slate-400 text-sm mt-1">Perfect for side-hustles</p>
                     </div>
                     <div className="bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                        Free Forever
                     </div>
                  </div>
                  <div className="text-4xl font-bold mb-8 relative z-10">
                     $0 <span className="text-lg font-medium text-slate-500">/ mo</span>
                  </div>
                  <div className="space-y-4 mb-10 flex-1 relative z-10">
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Core Features</p>
                     <li className="flex items-start text-slate-300">
                        <Check className="w-5 h-5 text-emerald-400 mr-3 shrink-0 mt-0.5" />
                        <span>Manage up to <strong>3 Active Clients</strong></span>
                     </li>
                     <li className="flex items-start text-slate-300">
                        <Check className="w-5 h-5 text-emerald-400 mr-3 shrink-0 mt-0.5" />
                        <span>Basic Revenue Tracking</span>
                     </li>
                     <li className="flex items-start text-slate-300">
                        <Check className="w-5 h-5 text-emerald-400 mr-3 shrink-0 mt-0.5" />
                        <span>Interaction History Log</span>
                     </li>
                     <li className="flex items-start text-slate-300">
                        <Database className="w-5 h-5 text-slate-500 mr-3 shrink-0 mt-0.5" />
                        <span>Local-First Data Storage (Till full launch)</span>
                     </li>
                  </div>
                  <Button onClick={onGetStarted} className="w-full bg-white text-slate-900 hover:bg-slate-100 border-none font-bold py-4 rounded-xl">
                    Start for Free
                  </Button>
               </div>
               
               {/* PRO PLAN - WAITLIST */}
               <div className="bg-gradient-to-b from-indigo-900/80 to-indigo-950/80 border border-indigo-500/50 rounded-3xl p-8 flex flex-col relative overflow-hidden transform md:-translate-y-4 shadow-2xl hover:shadow-indigo-500/20 transition-all">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_20px_2px_rgba(99,102,241,0.5)]"></div>
                  
                  <div className="flex justify-between items-start mb-2">
                     <div>
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                           Pro Orbit <Crown size={20} className="text-amber-400 fill-amber-400" />
                        </h3>
                        <p className="text-indigo-200 text-sm mt-1">For full-time freelancers</p>
                     </div>
                     <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-amber-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg shadow-amber-500/20 animate-pulse-slow">
                        Invite Only
                     </div>
                  </div>
                  
                  <div className="text-4xl font-bold mb-8">
                     <span className="text-3xl text-indigo-300">Coming Soon</span>
                  </div>

                   <div className="space-y-4 mb-10 flex-1">
                     <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Target Features</p>
                     <li className="flex items-start text-white/50">
                        <Check className="w-5 h-5 text-indigo-400 mr-3 shrink-0 mt-0.5" />
                        <span className="font-semibold text-white">Unlimited Active Clients</span>
                     </li>
                     <li className="flex items-start text-white/50">
                        <Zap className="w-5 h-5 text-amber-400 mr-3 shrink-0 mt-0.5" />
                        <span><strong className="text-amber-400">AI Co-Pilot</strong> (Email Drafting)</span>
                     </li>
                     <li className="flex items-start text-white/50">
                        <BarChart3 className="w-5 h-5 text-indigo-400 mr-3 shrink-0 mt-0.5" />
                        <span>Advanced Pipeline Analytics</span>
                     </li>
                  </div>
                  
                  <Button 
                    onClick={onShowWaitlist} 
                    className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-none font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/25 relative overflow-hidden group"
                  >
                     <span className="relative z-10">Join Pro Early Access</span>
                     <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </Button>
                  <p className="text-center text-xs text-indigo-300 mt-3">Join 400+ freelancers on the waitlist</p>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
               <Rocket className="w-5 h-5 text-indigo-600" />
               <span className="text-lg font-bold text-slate-900">Orbit</span>
            </div>
            <p className="text-slate-400 text-sm">© 2025 Orbit CRM. Built for freelancers, by freelancers.</p>
         </div>
      </footer>
    </div>
  );
};