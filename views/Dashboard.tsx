import React, { useState } from 'react';
import { AppState } from '../types';
import { ArrowUpRight, Clock, AlertCircle, DollarSign, CheckCircle2, Flame, ShieldCheck, ShieldAlert, Target, Plus, Users, X, Info } from 'lucide-react';

interface DashboardProps {
  state: AppState;
  onClientClick: (id: string) => void;
  onAddClient?: () => void;
}

const AnnouncementBanner = () => {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-lg shadow-indigo-200 mb-8 flex items-start justify-between animate-fade-in relative overflow-hidden group">
       <div className="absolute top-0 right-0 p-12 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:bg-white/20 transition-all"></div>
       <div className="flex gap-4 relative z-10">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm h-fit">
             <Info className="w-5 h-5 text-white" />
          </div>
          <div>
             <h4 className="font-bold text-lg mb-1">Orbit Public Beta is Live!</h4>
             <p className="text-indigo-100 text-sm leading-relaxed max-w-xl">
                You are using the stable beta release. We are currently rolling out the <strong>Pro AI</strong> features in batches. 
                Keep an eye on this space for the official Full Launch announcement.
             </p>
          </div>
       </div>
       <button onClick={() => setVisible(false)} className="text-indigo-200 hover:text-white hover:bg-white/10 p-1 rounded-lg transition-colors relative z-10">
          <X size={20} />
       </button>
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ state, onClientClick }) => {
  const { clients, userSettings } = state;

  // Logic: "Need follow up"
  const today = new Date();
  
  const needsFollowUp = clients.filter(c => {
    if (c.status === 'Archived' || c.status === 'Former') return false;
    
    // Check specific follow up date
    if (c.nextFollowUpDate && new Date(c.nextFollowUpDate) <= today) return true;
    
    // Check inactivity gap (e.g., 14 days default for active/leads)
    if (c.lastContactDate) {
      const last = new Date(c.lastContactDate);
      const diffTime = Math.abs(today.getTime() - last.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      return diffDays > 14; 
    }
    
    // If new and never contacted
    return !c.lastContactDate;
  });

  // Calculate Revenue Metrics
  const totalPipelineValue = clients
    .filter(c => c.status === 'Lead' || c.status === 'Active')
    .reduce((sum, c) => sum + (c.revenuePotential || 0), 0);

  const revenueAtRisk = needsFollowUp
    .reduce((sum, c) => sum + (c.revenuePotential || 0), 0);

  const activeClients = clients.filter(c => c.status === 'Active').length;

  const systemStatus = needsFollowUp.length === 0 ? 'SECURE' : 'AT_RISK';
  
  // Goal Calculation
  const revenueGoal = userSettings.dailyRevenueGoal || 1000;
  const progressPercent = Math.min(Math.round((totalPipelineValue / revenueGoal) * 100), 100);

  // Stat Card Component
  const StatCard = ({ label, value, icon: Icon, color, subtext, subtextColor }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-full hover:shadow-md transition-shadow animate-fade-in-up">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {subtext && <span className={`text-xs font-bold px-2 py-1 rounded-full ${subtextColor || 'bg-slate-50 text-slate-500'}`}>{subtext}</span>}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{value}</h3>
        <p className="text-sm text-slate-500 font-medium mt-1">{label}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <AnnouncementBanner />

      {/* Header with Streak */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 rounded text-xs font-bold tracking-wider uppercase border ${
               clients.length === 0 ? 'bg-slate-50 text-slate-500 border-slate-200' :
               systemStatus === 'SECURE' 
               ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
               : 'bg-rose-50 text-rose-600 border-rose-100'
            }`}>
               System Status: {clients.length === 0 ? 'Standing By' : (systemStatus === 'SECURE' ? 'Nominal' : 'Action Required')}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Mission Control</h2>
          <p className="text-slate-500 mt-1">Revenue protection active for {userSettings.name}.</p>
        </div>
        
        <div className="flex gap-4">
           {/* Streak Widget */}
           <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5 transform hover:scale-105 transition-transform duration-300">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-rose-500 text-white rounded-xl shadow-lg shadow-orange-200 animate-pulse">
                 <Flame size={24} fill="currentColor" />
              </div>
              <div>
                 <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Orbit Streak</div>
                 <div className="text-2xl font-black text-slate-900 leading-none flex items-baseline">
                    {userSettings.streak || 1} <span className="text-sm font-semibold text-slate-400 ml-1">days</span>
                 </div>
              </div>
           </div>

           {/* Health Status Widget */}
           <div className={`px-6 py-4 rounded-2xl border shadow-sm flex items-center gap-5 ${
              systemStatus === 'SECURE' ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'
           }`}>
              <div className={`p-3 rounded-xl ${
                 systemStatus === 'SECURE' ? 'bg-emerald-200 text-emerald-700' : 'bg-rose-100 text-rose-600'
              }`}>
                 {systemStatus === 'SECURE' ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
              </div>
              <div className="hidden sm:block">
                 <div className="text-xs font-bold uppercase tracking-wider opacity-70">Revenue Safety</div>
                 <div className="text-sm font-bold leading-none mt-1">
                    {clients.length === 0 ? 'Waiting for Data' : (systemStatus === 'SECURE' ? '100% Protected' : `${needsFollowUp.length} Clients Exposed`)}
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Goal Progress Widget */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col md:flex-row items-center gap-6 animate-fade-in-up">
         <div className="flex items-center gap-4 w-full md:w-1/3">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
               <Target size={24} />
            </div>
            <div>
               <h3 className="text-slate-900 font-bold">Monthly Target</h3>
               <p className="text-slate-500 text-sm">Pipeline coverage vs Goal</p>
            </div>
         </div>
         <div className="w-full md:flex-1">
            <div className="flex justify-between text-sm font-medium mb-2">
               <span className="text-indigo-600">${totalPipelineValue.toLocaleString()} Pipeline</span>
               <span className="text-slate-400">Goal: ${revenueGoal.toLocaleString()}</span>
            </div>
            <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-1000 ease-out"
                 style={{ width: `${progressPercent}%` }}
               ></div>
            </div>
         </div>
         <div className="w-full md:w-auto text-right">
            <span className="text-2xl font-black text-slate-800">{progressPercent}%</span>
            <span className="block text-xs font-bold text-slate-400 uppercase">Coverage</span>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Revenue at Risk" 
          value={`$${revenueAtRisk.toLocaleString()}`} 
          icon={AlertCircle} 
          color={revenueAtRisk > 0 ? "bg-rose-500" : "bg-emerald-500"}
          subtext={revenueAtRisk > 0 ? "Leaking" : "Secure"}
          subtextColor={revenueAtRisk > 0 ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}
        />
        <StatCard 
          label="Estimated Pipeline" 
          value={`$${totalPipelineValue.toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-indigo-500"
        />
        <StatCard 
          label="Active Relationships" 
          value={activeClients} 
          icon={CheckCircle2} 
          color="bg-sky-500"
        />
      </div>

      {/* Action List or Zero State */}
      {clients.length === 0 ? (
         <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center animate-fade-in-up bg-slate-50/50">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
               <Users className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Initialize Your Orbit</h3>
            <p className="text-slate-500 max-w-md mb-8">
               Your dashboard is waiting. Add your first client to start tracking revenue, setting reminders, and automating your workflow.
            </p>
            {/* Visual indicator pointing to the sidebar button (conceptually) */}
            <div className="flex items-center text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg">
               <Plus className="w-4 h-4 mr-2" />
               Click "Add New Client" in the sidebar
            </div>
         </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden relative animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className={`absolute top-0 left-0 w-1 h-full ${needsFollowUp.length > 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              {needsFollowUp.length > 0 ? (
                  <>
                    <ShieldAlert className="w-5 h-5 text-rose-500 mr-2" />
                    Orbit Breaches <span className="ml-2 bg-rose-100 text-rose-700 text-xs px-2 py-0.5 rounded-full">{needsFollowUp.length}</span>
                  </>
              ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 text-emerald-500 mr-2" />
                    Safety Net Active
                  </>
              )}
            </h3>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {needsFollowUp.length > 0 ? 'Attention Required' : 'All Clear'}
            </span>
          </div>
          
          {needsFollowUp.length === 0 ? (
            <div className="p-12 text-center bg-gradient-to-b from-white to-emerald-50/30">
              <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-100 border-4 border-white animate-pulse-slow">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              </div>
              <h4 className="text-slate-900 font-bold text-xl mb-2">No Neglected Clients</h4>
              <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                Excellent work. Your relationship safety net is holding strong. 
                Zero revenue is currently at risk due to inactivity.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {needsFollowUp.map(client => {
                  const daysSince = client.lastContactDate 
                  ? Math.floor((new Date().getTime() - new Date(client.lastContactDate).getTime()) / (1000 * 3600 * 24))
                  : 'Never';

                  return (
                    <div 
                      key={client.id} 
                      onClick={() => onClientClick(client.id)}
                      className="p-5 hover:bg-rose-50/30 cursor-pointer transition-colors flex flex-col md:flex-row md:items-center justify-between group gap-4 relative overflow-hidden"
                    >
                      {/* Hover highlight bar */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-lg mr-4 border-2 border-white shadow-sm group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-slate-900 font-bold group-hover:text-rose-600 transition-colors">{client.name}</h4>
                          <div className="flex items-center mt-1 text-sm text-slate-500">
                            <span className="bg-slate-100 px-1.5 rounded text-xs font-medium text-slate-600 mr-2">{client.company || 'Client'}</span>
                            {client.revenuePotential > 0 && (
                              <span className="text-emerald-600 font-bold flex items-center text-xs">
                                  <DollarSign size={10} className="mr-0.5" />
                                  {client.revenuePotential.toLocaleString()} risk
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pl-16 md:pl-0">
                        <div className="text-right">
                          <span className="block text-xs text-rose-500 font-bold uppercase tracking-wider mb-1">Drifting Away</span>
                          <div className={`text-sm font-bold inline-flex items-center text-slate-700`}>
                            <Clock className="w-3 h-3 mr-1.5 text-slate-400" />
                            {daysSince === 'Never' ? 'Uncontacted' : `${daysSince} days silent`}
                          </div>
                        </div>
                        
                        <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:border-rose-200 group-hover:text-rose-600 transition-all shadow-sm">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};