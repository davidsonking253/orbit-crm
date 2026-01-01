import React, { useState } from 'react';
import { AppState } from '../types';
import { Button } from '../components/ui/Button';
import { Shield, FileText, Lock, User, Target, Save, ChevronRight, X, Check, AlertTriangle, Rocket } from 'lucide-react';

interface SettingsProps {
  state: AppState;
  onUpdateSettings: (settings: AppState['userSettings']) => void;
  onResetData: () => void;
  onShowWaitlist: () => void;
}

const Modal = ({ title, onClose, children }: { title: string, onClose: () => void, children?: React.ReactNode }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
     <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col relative animate-fade-in-up h-full max-h-[85vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
           <h2 className="text-xl font-bold text-slate-900">{title}</h2>
           <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
              <X size={20} />
           </button>
        </div>
        <div className="p-8 overflow-y-auto text-slate-600 text-sm leading-relaxed space-y-6 flex-1">
           {children}
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl flex justify-end shrink-0">
           <Button onClick={onClose}>Close Document</Button>
        </div>
     </div>
  </div>
);

export const Settings: React.FC<SettingsProps> = ({ state, onUpdateSettings, onResetData, onShowWaitlist }) => {
  const [name, setName] = useState(state.userSettings.name);
  const [goal, setGoal] = useState(state.userSettings.dailyRevenueGoal || 1000);
  const [isSaved, setIsSaved] = useState(false);
  const [activeModal, setActiveModal] = useState<'tos' | 'privacy' | null>(null);

  const handleSaveProfile = () => {
    onUpdateSettings({
      ...state.userSettings,
      name,
      dailyRevenueGoal: goal
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in pb-12">
       <div>
          <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
          <p className="text-slate-500 text-sm">Manage your profile, preferences, and legal information.</p>
       </div>

       {/* Profile & Goals Card */}
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
             <User className="w-5 h-5 text-indigo-600 mr-2" />
             Profile & Goals
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
               <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Display Name</label>
               <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text"
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
               </div>
            </div>
            <div>
               <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Monthly Revenue Target</label>
               <div className="relative">
                  <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="number" 
                    value={goal} 
                    onChange={e => setGoal(Number(e.target.value))} 
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
               </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
             <Button 
               onClick={handleSaveProfile} 
               disabled={isSaved}
               className={isSaved ? "bg-emerald-600 hover:bg-emerald-700" : ""}
             >
                {isSaved ? (
                   <>
                     <Check className="w-4 h-4 mr-2" /> Saved
                   </>
                ) : (
                   <>
                     <Save className="w-4 h-4 mr-2" /> Save Changes
                   </>
                )}
             </Button>
          </div>
       </div>

       {/* Subscription Card */}
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
             <Shield className="w-5 h-5 text-indigo-600 mr-2" />
             Subscription Plan
          </h3>
          <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
             <div className="mb-4 sm:mb-0">
                <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                  {state.userSettings.isPro ? (
                    <>
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Pro Member
                    </>
                  ) : (
                    <>
                      <div className="w-2 h-2 rounded-full bg-slate-400"></div> Free Starter Plan
                    </>
                  )}
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  {state.userSettings.isPro 
                    ? 'You have access to unlimited clients and AI features.' 
                    : `Usage: ${state.clients.length} / 3 client slots active.`}
                </p>
             </div>
             {!state.userSettings.isPro && (
               <Button 
                 onClick={onShowWaitlist}
                 variant="secondary"
                 className="bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200"
               >
                 Join Pro Waitlist
               </Button>
             )}
          </div>
       </div>

       {/* Legal & About Card */}
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
             <FileText className="w-5 h-5 text-slate-400 mr-2" />
             Legal & Privacy
          </h3>
          <div className="space-y-1">
             <button onClick={() => setActiveModal('tos')} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors text-left group">
                <div className="flex items-center">
                   <div className="p-2 bg-slate-100 rounded-lg mr-3 text-slate-500 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                      <FileText size={18} />
                   </div>
                   <span className="text-sm font-medium text-slate-700">Terms of Service</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
             </button>
             <button onClick={() => setActiveModal('privacy')} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors text-left group">
                <div className="flex items-center">
                   <div className="p-2 bg-slate-100 rounded-lg mr-3 text-slate-500 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                      <Lock size={18} />
                   </div>
                   <span className="text-sm font-medium text-slate-700">Privacy Policy</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
             </button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-100">
             <div className="bg-slate-900 rounded-xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-indigo-600 opacity-20 blur-3xl pointer-events-none"></div>
                <div className="relative z-10 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                       <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                          <Rocket className="w-5 h-5 text-indigo-300" />
                       </div>
                       <div>
                        <h3 className="font-bold leading-none">Orbit</h3>
                        <p className="text-indigo-200 text-xs mt-1">v1.0.0-Public-Beta</p>
                       </div>
                    </div>
                </div>
             </div>
          </div>
       </div>

       {/* Danger Zone */}
       <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
          <h3 className="text-lg font-bold text-rose-900 mb-4 flex items-center">
             <AlertTriangle className="w-5 h-5 text-rose-600 mr-2" />
             Danger Zone
          </h3>
          <p className="text-sm text-rose-700/80 mb-4 leading-relaxed">
             This action will permanently delete all your clients, interactions, and settings from this browser. This cannot be undone.
          </p>
          <button onClick={onResetData} className="px-4 py-2 bg-white border border-rose-200 text-rose-600 text-sm font-semibold rounded-lg hover:bg-rose-600 hover:text-white hover:border-transparent shadow-sm transition-all">
            Reset All Application Data
          </button>
       </div>

       {activeModal === 'tos' && (
          <Modal title="Terms of Service" onClose={() => setActiveModal(null)}>
             <div className="space-y-6">
               <section>
                 <h4 className="font-bold text-slate-900 mb-2">1. Acceptance of Terms</h4>
                 <p>By accessing and using Orbit ("the App"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.</p>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">2. Local-First Architecture</h4>
                 <p>Orbit operates on a "Local-First" basis. This means:</p>
                 <ul className="list-disc pl-5 mt-2 space-y-1">
                   <li>All client data, interaction logs, and revenue information are stored exclusively in your browser's LocalStorage.</li>
                   <li>Orbit developers do not have access to your client list or business data.</li>
                   <li>You are solely responsible for backing up your data. Clearing your browser cache may result in permanent data loss.</li>
                 </ul>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">3. Pro Membership & Payments</h4>
                 <p>Certain features (Orbit Pro) may require a subscription. We reserve the right to change pricing with reasonable notice. Since the current version is a Beta, "Pro" features may be accessed via a waitlist or temporary promotional access.</p>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">4. AI Features & Disclaimer</h4>
                 <p>The "AI Co-Pilot" and drafting features utilize third-party Artificial Intelligence models (e.g., Google Gemini). By using these features, you acknowledge that:</p>
                 <ul className="list-disc pl-5 mt-2 space-y-1">
                   <li>AI-generated content may contain inaccuracies.</li>
                   <li>You should review all drafts before sending them to clients.</li>
                   <li>Orbit is not liable for any business loss resulting from the use of AI suggestions.</li>
                 </ul>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">5. Limitations of Liability</h4>
                 <p>In no event shall Orbit or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the App.</p>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">6. Modifications</h4>
                 <p>Orbit may revise these terms of service for its application at any time without notice. By using this application you are agreeing to be bound by the then current version of these terms of service.</p>
               </section>

               <section>
                 <h4 className="font-bold text-slate-900 mb-2">7. Governing Law</h4>
                 <p>These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which you reside, without regard to its conflict of law provisions.</p>
               </section>
             </div>
          </Modal>
       )}

       {activeModal === 'privacy' && (
          <Modal title="Privacy Policy" onClose={() => setActiveModal(null)}>
             <div className="space-y-6">
                <section>
                   <h4 className="font-bold text-slate-900 mb-2">1. Data Collection Philosophy</h4>
                   <p>Orbit is designed with privacy as a core feature. We function differently than traditional cloud CRMs. We do not collect, store, or sell your personal client database. Your business data lives on your device.</p>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">2. Information We Collect</h4>
                   <p>We may collect the following limited data types for operational purposes:</p>
                   <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li><strong>Waitlist Data:</strong> If you sign up for Orbit Pro, we collect your email address via Formspree.</li>
                      <li><strong>Usage Analytics:</strong> We use privacy-friendly analytics (e.g., GoatCounter, PostHog) to track aggregate usage patterns (e.g., "how many users clicked the 'Add Client' button"). This data is anonymized.</li>
                   </ul>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">3. Third-Party Data Processors</h4>
                   <p>When you use specific features, data must be sent to third parties:</p>
                   <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li><strong>Google Gemini API:</strong> When generating email drafts, the context you provide (Client Name, Tone) is transmitted to Google's servers to generate the text. This data is not used to train their models in our configuration.</li>
                      <li><strong>Formspree:</strong> Used for waitlist management and feedback forms.</li>
                   </ul>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">4. Data Storage & Security</h4>
                   <p>Your primary CRM data (Clients, Revenue, Notes) is stored in `localStorage`. This is secure against remote hacks but vulnerable to local device access. We recommend securing your device with a strong password.</p>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">5. Cookies</h4>
                   <p>We use local storage (not traditional tracking cookies) to maintain your session state (e.g., keeping you logged in). These are essential for the application to function.</p>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">6. Changes to This Policy</h4>
                   <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date.</p>
                </section>

                <section>
                   <h4 className="font-bold text-slate-900 mb-2">7. Contact Us</h4>
                   <p>If you have any questions about this Privacy Policy, please contact us via the support link on our landing page.</p>
                </section>
             </div>
          </Modal>
       )}
    </div>
  );
};