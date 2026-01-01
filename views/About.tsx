import React from 'react';
import { Rocket, ShieldAlert, TrendingUp, HelpCircle, Mail, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface AboutProps {
   onShowFeedback?: () => void;
}

export const About: React.FC<AboutProps> = ({ onShowFeedback }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="text-center py-8">
         <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-4">
            <Rocket className="w-8 h-8 text-indigo-600" />
         </div>
         <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">The Orbit Philosophy</h1>
         <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Most tools are built for "organization." Orbit is built for <span className="text-indigo-600 font-bold">revenue protection</span>.
         </p>
      </div>

      {/* The Difference Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="p-8 border-b border-slate-100">
            <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-indigo-600 rounded-lg text-white">
                  <ShieldAlert size={24} fill="currentColor" className="text-indigo-100" />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Passive Revenue Protection</h2>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">
               Freelancers don't lose money because they are bad at their job. They lose money because they simply <strong>forget to follow up</strong>.
            </p>
         </div>
         
         <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {/* The Old Way */}
            <div className="p-8 bg-slate-50/50">
               <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <XCircle size={16} className="text-slate-400" /> The Other Guys
               </h3>
               <p className="font-bold text-slate-800 mb-2">Manual Maintenance</p>
               <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Tools like HubSpot, Boomerang, or Spreadsheets require you to manually set reminders or snooze emails.
               </p>
               <div className="bg-white p-4 rounded-lg border border-slate-200 text-sm text-slate-600 italic">
                  "If I forget to set the reminder task, the client is gone forever."
               </div>
            </div>

            {/* The Orbit Way */}
            <div className="p-8 bg-indigo-50/30">
               <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-indigo-600" /> The Orbit Way
               </h3>
               <p className="font-bold text-indigo-900 mb-2">Automated Safety Net</p>
               <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Orbit detects inactivity automatically. We don't wait for you to set a task. We watch the silence.
               </p>
               <div className="bg-white p-4 rounded-lg border border-indigo-100 text-sm text-indigo-800 font-medium shadow-sm">
                  If a lead goes quiet, Orbit flags it as "At Risk" automatically. You can't forget.
               </div>
            </div>
         </div>
      </div>

      {/* Revenue Potential Grid */}
      <div className="grid md:grid-cols-1 gap-6">
         <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 p-4 bg-emerald-100 rounded-2xl text-emerald-600">
               <TrendingUp size={32} />
            </div>
            <div>
               <h2 className="text-xl font-bold text-slate-900 mb-2">Visualizing Future Income</h2>
               <p className="text-slate-600 leading-relaxed mb-4">
                  Orbit forces you to assign a <strong>Revenue Potential</strong> ($) to every lead. This changes your psychology from "I have a lot of emails" to "I have $5,000 sitting in my inbox waiting to be closed."
               </p>
               <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-center text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                     <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Pipeline Coverage
                  </li>
                  <li className="flex items-center text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                     <span className="w-2 h-2 rounded-full bg-rose-500 mr-2"></span> Money At Risk
                  </li>
               </ul>
            </div>
         </div>
      </div>

      {/* Status Guide */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-slate-400" />
            <h2 className="text-lg font-bold text-slate-900">Status Guide</h2>
         </div>
         <div className="divide-y divide-slate-100">
            
            <div className="p-6 flex flex-col md:flex-row gap-6">
               <div className="w-full md:w-48 shrink-0">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-indigo-100 text-indigo-700 border border-indigo-200 shadow-sm inline-block">
                     Lead
                  </span>
               </div>
               <div>
                  <h3 className="font-bold text-slate-900 mb-1">The "Maybe" Pile</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                     Use this for anyone you have spoken to but haven't taken money from yet. 
                     <strong>Orbit tracks "Revenue Potential" here aggressively.</strong> 
                     These are the people you need to follow up with to close the deal.
                  </p>
               </div>
            </div>

            <div className="p-6 flex flex-col md:flex-row gap-6">
               <div className="w-full md:w-48 shrink-0">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-sm inline-block">
                     Active
                  </span>
               </div>
               <div>
                  <h3 className="font-bold text-slate-900 mb-1">Current Projects</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                     Clients you are currently working for. Revenue is secured. 
                     Orbit reminds you to check in periodically to maintain the relationship and look for upsell opportunities.
                  </p>
               </div>
            </div>

            <div className="p-6 flex flex-col md:flex-row gap-6">
               <div className="w-full md:w-48 shrink-0">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-slate-100 text-slate-600 border border-slate-200 shadow-sm inline-block">
                     Former
                  </span>
               </div>
               <div>
                  <h3 className="font-bold text-slate-900 mb-1">Past Successes</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                     Projects are complete. These are gold mines for referrals or re-engagement 3-6 months down the line. 
                     Orbit will occasionally nudge you to say hello.
                  </p>
               </div>
            </div>

            <div className="p-6 flex flex-col md:flex-row gap-6">
               <div className="w-full md:w-48 shrink-0">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-slate-100 text-slate-400 border border-slate-200 shadow-sm inline-block">
                     Archived
                  </span>
               </div>
               <div>
                  <h3 className="font-bold text-slate-900 mb-1">Cold Storage</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                     Dead leads, bad fits, or people who ghosted you. 
                     They are hidden from your main views and metrics, but kept in history just in case they return.
                  </p>
               </div>
            </div>

         </div>
      </div>

      {/* Contact / Beta Feedback */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-8 text-white text-center shadow-xl shadow-indigo-200">
         <h2 className="text-2xl font-bold mb-4">Help us shape Orbit</h2>
         <p className="text-indigo-100 mb-8 max-w-xl mx-auto">
            We are in Public Beta. If you find a bug, have a feature request, or just want to say hi, the developers are listening.
         </p>
         <Button 
            onClick={onShowFeedback}
            className="bg-white text-indigo-600 hover:bg-indigo-50 border-none shadow-lg transform hover:-translate-y-1 transition-transform"
         >
            <Mail className="w-4 h-4 mr-2" /> Send Feedback
         </Button>
      </div>

    </div>
  );
};