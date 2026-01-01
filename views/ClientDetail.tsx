import React, { useState, useEffect, useRef } from 'react';
import { Client, Interaction, InteractionType, ClientStatus } from '../types';
import { Button } from '../components/ui/Button';
import { generateFollowUpDraft } from '../services/geminiService';
import { Phone, Mail, MessageSquare, ArrowLeft, Calendar, Wand2, Trash2, Edit2, Save, X, Tag, DollarSign, AlertTriangle, ChevronDown, CheckCircle2, Users, MessageCircle, Sparkles, Copy, Check, Lock } from 'lucide-react';
import { generateId } from '../services/storage';

interface ClientDetailProps {
  client: Client;
  interactions: Interaction[];
  isPro: boolean;
  onBack: () => void;
  onUpdateClient: (updatedClient: Client) => void;
  onDeleteClient: (id: string) => void;
  onAddInteraction: (interaction: Interaction) => void;
  onShowWaitlist: () => void;
}

export const ClientDetail: React.FC<ClientDetailProps> = ({ 
  client, 
  interactions, 
  isPro,
  onBack, 
  onUpdateClient, 
  onDeleteClient,
  onAddInteraction,
  onShowWaitlist
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'info'>('history');
  const [note, setNote] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState<string | null>(null);
  const [draftTone, setDraftTone] = useState<'formal' | 'casual' | 'urgent'>('formal');
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // Edit State
  const [editForm, setEditForm] = useState<Partial<Client>>({});

  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of history on load
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [interactions]);

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const handleLogInteraction = (type: InteractionType) => {
    const newInteraction: Interaction = {
      id: generateId(),
      clientId: client.id,
      type,
      date: new Date().toISOString(),
      notes: note || (type === InteractionType.CALL ? 'Logged a call' : 'Logged an interaction')
    };
    
    onAddInteraction(newInteraction);
    onUpdateClient({ ...client, lastContactDate: newInteraction.date });
    setNote('');
    setGeneratedDraft(null);
    setShowSuccess(true);
  };

  const handleGenerateDraft = async () => {
    // GATED FEATURE: AI Drafting
    if (!isPro) {
      onShowWaitlist();
      return;
    }

    setIsDrafting(true);
    const draft = await generateFollowUpDraft(client, draftTone);
    setGeneratedDraft(draft);
    setNote(draft);
    setIsDrafting(false);
  };

  const handleCopyDraft = () => {
    if (note) {
      navigator.clipboard.writeText(note);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const startEditing = () => {
    setEditForm({
      name: client.name,
      company: client.company,
      email: client.email,
      phone: client.phone,
      revenuePotential: client.revenuePotential,
      status: client.status,
      tags: client.tags || []
    });
    setIsEditing(true);
  };

  const saveEditing = () => {
    onUpdateClient({ ...client, ...editForm as Client });
    setIsEditing(false);
  };

  const sortedInteractions = [...interactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getInteractionIcon = (type: InteractionType) => {
    switch (type) {
      case InteractionType.CALL: return <Phone size={14} />;
      case InteractionType.EMAIL: return <Mail size={14} />;
      case InteractionType.MEETING: return <Users size={14} />;
      case InteractionType.WHATSAPP: return <MessageCircle size={14} />;
      case InteractionType.NOTE: return <MessageSquare size={14} />;
      default: return <MessageSquare size={14} />;
    }
  };

  const getInteractionStyles = (type: InteractionType) => {
    switch (type) {
      case InteractionType.CALL: return 'bg-sky-100 text-sky-600 border-sky-200';
      case InteractionType.EMAIL: return 'bg-violet-100 text-violet-600 border-violet-200';
      case InteractionType.MEETING: return 'bg-amber-100 text-amber-600 border-amber-200';
      case InteractionType.WHATSAPP: return 'bg-emerald-100 text-emerald-600 border-emerald-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 relative">
      {/* Success Overlay */}
      {showSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
           <div className="bg-white/90 backdrop-blur-md px-8 py-6 rounded-2xl shadow-2xl border border-emerald-100 flex flex-col items-center animate-fade-in-up transform scale-105">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 animate-bounce">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Orbit Closed!</h3>
              <p className="text-emerald-600 font-medium">Client relationship secured.</p>
           </div>
        </div>
      )}

      {/* Left Column: Client Info */}
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <button onClick={onBack} className="text-slate-500 hover:text-indigo-600 flex items-center text-sm font-medium mb-2 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Mission Control
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-hidden">
          <div className="text-center mb-6">
             <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-500 mb-4 border-4 border-slate-50 shadow-inner">
                {client.name.charAt(0)}
             </div>
             <h1 className="text-2xl font-bold text-slate-900 leading-tight">{client.name}</h1>
             {client.company && <p className="text-slate-500 font-medium">{client.company}</p>}
             
             <div className="mt-3 flex justify-center">
                 <div className="relative inline-block group">
                    <select
                        value={client.status}
                        onChange={(e) => onUpdateClient({...client, status: e.target.value as ClientStatus})}
                        className={`appearance-none cursor-pointer pl-4 pr-8 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 border-2 border-transparent hover:border-black/5 transition-all ${
                            client.status === ClientStatus.ACTIVE ? 'bg-emerald-100 text-emerald-700' : 
                            client.status === ClientStatus.LEAD ? 'bg-indigo-100 text-indigo-700' :
                            'bg-slate-100 text-slate-600'
                        }`}
                    >
                        {Object.values(ClientStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ChevronDown size={12} className={`opacity-70 ${
                            client.status === ClientStatus.ACTIVE ? 'text-emerald-700' : 
                            client.status === ClientStatus.LEAD ? 'text-indigo-700' :
                            'text-slate-600'
                        }`} />
                    </div>
                 </div>
             </div>

             <div className="mt-6">
                <Button variant="outline" onClick={startEditing} className="w-full border-slate-300 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-all">
                   <Edit2 className="w-4 h-4 mr-2" /> Edit Profile
                </Button>
             </div>
          </div>

          <div className="space-y-6">
             <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100/50">
                <div className="flex items-center justify-between mb-1">
                   <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Revenue Potential</span>
                   <DollarSign className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="text-2xl font-bold text-slate-800 tracking-tight">
                   ${(client.revenuePotential || 0).toLocaleString()}
                </div>
             </div>

             <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                   Contact Details
                   <div className="h-px bg-slate-100 flex-1"></div>
                </h3>
                <div className="space-y-3">
                   <div className="flex items-center group">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center mr-3 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                         <Mail className="w-4 h-4" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                         <p className="text-xs text-slate-400">Email</p>
                         {client.email ? (
                           <a href={`mailto:${client.email}`} className="text-sm font-medium text-slate-700 hover:text-indigo-600 truncate block transition-colors">
                             {client.email}
                           </a>
                         ) : (
                           <span className="text-sm text-slate-300 italic">No email added</span>
                         )}
                      </div>
                   </div>
                   <div className="flex items-center group">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center mr-3 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                         <Phone className="w-4 h-4" />
                      </div>
                      <div>
                         <p className="text-xs text-slate-400">Phone</p>
                         {client.phone ? (
                           <a href={`tel:${client.phone}`} className="text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors">
                             {client.phone}
                           </a>
                         ) : (
                           <span className="text-sm text-slate-300 italic">No phone added</span>
                         )}
                      </div>
                   </div>
                </div>
             </div>

             <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                   Planning
                   <div className="h-px bg-slate-100 flex-1"></div>
                </h3>
                <div className="space-y-3">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                       <label className="text-xs text-slate-500 font-medium mb-1 block">Next Follow-up</label>
                       <input 
                           type="date" 
                           className="w-full bg-white p-2 border border-slate-200 rounded-md text-sm text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
                           value={client.nextFollowUpDate ? client.nextFollowUpDate.split('T')[0] : ''}
                           onChange={(e) => onUpdateClient({...client, nextFollowUpDate: new Date(e.target.value).toISOString()})}
                       />
                    </div>
                    <div className="flex justify-between items-center text-sm px-1">
                       <span className="text-slate-500 flex items-center gap-2"><Calendar className="w-3 h-3"/> Last Contact</span>
                       <span className="font-medium text-slate-700">
                          {client.lastContactDate ? new Date(client.lastContactDate).toLocaleDateString() : 'Never'}
                       </span>
                    </div>
                </div>
             </div>

              {client.tags && client.tags.length > 0 && (
                <div>
                   <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tags</h3>
                   <div className="flex flex-wrap gap-2">
                      {client.tags.map(tag => (
                         <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md flex items-center border border-slate-200">
                            <Tag size={10} className="mr-1 opacity-50" /> {tag}
                         </span>
                      ))}
                   </div>
                </div>
              )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
             <Button 
                variant="ghost" 
                className="w-full text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-100" 
                onClick={() => setShowDeleteModal(true)}
             >
                <Trash2 className="w-4 h-4 mr-2" /> Delete Client
             </Button>
          </div>
        </div>
      </div>

      {/* Right Column: Interaction Log */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden h-[600px] md:h-auto">
        <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
           <button 
             onClick={() => setActiveTab('history')}
             className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'history' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
           >
             History & Notes
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50" ref={scrollRef}>
           {sortedInteractions.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-slate-400">
                   <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                     <MessageSquare className="w-8 h-8 text-slate-300" />
                   </div>
                   <p className="font-medium">No interactions yet</p>
                   <p className="text-sm mt-1 opacity-75">Log a call or note to start tracking.</p>
               </div>
           ) : (
               <div className="space-y-6 relative before:absolute before:left-[19px] before:top-0 before:bottom-0 before:w-0.5 before:bg-slate-200">
                   {sortedInteractions.map(interaction => (
                       <div key={interaction.id} className="flex gap-4 relative animate-fade-in-up">
                           <div className="flex flex-col items-center z-10">
                               <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-sm ${getInteractionStyles(interaction.type)}`}>
                                  {getInteractionIcon(interaction.type)}
                               </div>
                           </div>
                           <div className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                               <div className="flex justify-between items-center mb-2">
                                   <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">{interaction.type}</span>
                                   <span className="text-xs text-slate-400 tabular-nums">{new Date(interaction.date).toLocaleString()}</span>
                               </div>
                               <p className="text-slate-700 text-sm whitespace-pre-wrap leading-relaxed">{interaction.notes}</p>
                           </div>
                       </div>
                   ))}
               </div>
           )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200">
            {generatedDraft && (
                <div className="mb-3 p-3 bg-indigo-50 rounded-lg text-xs text-indigo-800 border border-indigo-100 flex justify-between items-start animate-fade-in">
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <Sparkles className="w-3 h-3 text-indigo-500" />
                          <span className="font-bold">AI Draft Generated ({draftTone})</span>
                       </div>
                       <span className="opacity-80">Review and edit the text below before saving.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={handleCopyDraft} 
                        className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md transition-all ${isCopied ? 'text-emerald-600 bg-emerald-100' : 'text-indigo-600 hover:bg-indigo-100'}`}
                        title="Copy to Clipboard"
                      >
                         {isCopied ? <Check size={14} /> : <Copy size={14} />}
                         {isCopied ? 'Copied' : 'Copy'}
                      </button>
                      <button onClick={() => setGeneratedDraft(null)} className="text-indigo-400 hover:text-indigo-700 p-1"><X size={14} /></button>
                    </div>
                </div>
            )}
            <div className="relative">
              <textarea 
                  className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none shadow-sm transition-shadow min-h-[100px]"
                  rows={3}
                  placeholder="Log a call, email summary, or notes..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
              />
            </div>
            
            <div className="flex flex-col md:flex-row gap-3 mt-3 justify-between items-center">
                <div className="flex flex-wrap gap-2 justify-center md:justify-start flex-1">
                    <Button size="sm" variant="ghost" className="hover:bg-sky-50 hover:text-sky-600" onClick={() => handleLogInteraction(InteractionType.CALL)}>
                        <Phone className="w-4 h-4 mr-1.5" /> Call
                    </Button>
                    <Button size="sm" variant="ghost" className="hover:bg-violet-50 hover:text-violet-600" onClick={() => handleLogInteraction(InteractionType.EMAIL)}>
                        <Mail className="w-4 h-4 mr-1.5" /> Email
                    </Button>
                    <Button size="sm" variant="ghost" className="hover:bg-emerald-50 hover:text-emerald-600" onClick={() => handleLogInteraction(InteractionType.WHATSAPP)}>
                        <MessageCircle className="w-4 h-4 mr-1.5" /> Chat
                    </Button>
                     <Button size="sm" variant="ghost" className="hover:bg-amber-50 hover:text-amber-600" onClick={() => handleLogInteraction(InteractionType.MEETING)}>
                        <Users className="w-4 h-4 mr-1.5" /> Meet
                    </Button>
                    <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>
                    <Button size="sm" variant="primary" onClick={() => handleLogInteraction(InteractionType.NOTE)} disabled={!note.trim()}>
                        Save Note
                    </Button>
                </div>
                
                <div className="w-full md:w-auto flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
                    <select 
                      className="bg-transparent text-xs font-semibold text-slate-600 outline-none pl-2 pr-1 cursor-pointer hover:text-indigo-600 transition-colors"
                      value={draftTone}
                      onChange={(e) => setDraftTone(e.target.value as any)}
                    >
                      <option value="formal">Formal</option>
                      <option value="casual">Casual</option>
                      <option value="urgent">Urgent</option>
                    </select>
                    <Button 
                        size="sm" 
                        variant="secondary" 
                        className={`w-full md:w-auto text-white border-none shadow-sm hover:shadow-indigo-200 py-1.5 ${!isPro ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gradient-to-r from-violet-600 to-indigo-600'}`}
                        onClick={handleGenerateDraft}
                        isLoading={isDrafting}
                    >
                        {!isPro ? (
                           <><Lock className="w-3 h-3 mr-1.5 text-amber-400" /> Unlock AI</>
                        ) : (
                           <><Wand2 className="w-3 h-3 mr-1.5" /> AI Draft</>
                        )}
                    </Button>
                </div>
            </div>
        </div>
      </div>

      {/* Edit Modal Omitted for Brevity (Same as before) */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto transform transition-all scale-100">
              <button onClick={() => setIsEditing(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                   <Edit2 className="w-5 h-5 text-indigo-600" />
                </div>
                Edit Client Profile
              </h2>
              
              <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Name</label>
                        <input 
                           type="text"
                           className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                           value={editForm.name || ''}
                           onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
                        <select 
                           className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all"
                           value={editForm.status}
                           onChange={(e) => setEditForm({...editForm, status: e.target.value as ClientStatus})}
                        >
                           {Object.values(ClientStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company</label>
                     <input 
                        type="text"
                        className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={editForm.company || ''}
                        onChange={(e) => setEditForm({...editForm, company: e.target.value})}
                     />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                        <input 
                           type="email"
                           className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                           value={editForm.email || ''}
                           onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone</label>
                        <input 
                           type="text"
                           className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                           value={editForm.phone || ''}
                           onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                        />
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-1.5">Revenue Potential ($)</label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                        <input 
                            type="number"
                            className="w-full pl-7 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            value={editForm.revenuePotential}
                            onChange={(e) => setEditForm({...editForm, revenuePotential: Number(e.target.value)})}
                        />
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tags (comma separated)</label>
                     <input 
                        type="text"
                        placeholder="design, web, urgent"
                        className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={editForm.tags?.join(', ') || ''}
                        onChange={(e) => setEditForm({...editForm, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)})}
                     />
                  </div>
              </div>

              <div className="mt-8 flex justify-end gap-3 pt-5 border-t border-slate-100">
                 <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                 <Button onClick={saveEditing}>
                    <Save className="w-4 h-4 mr-2" /> Save Changes
                 </Button>
              </div>
           </div>
        </div>
      )}
      
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative transform transition-all scale-100">
              <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mx-auto mb-4">
                 <AlertTriangle className="w-6 h-6 text-rose-600" />
              </div>
              <div className="text-center mb-6">
                 <h2 className="text-xl font-bold text-slate-900 mb-2">Delete Client?</h2>
                 <p className="text-slate-500 text-sm leading-relaxed">
                    Are you sure you want to delete <strong>{client.name}</strong>? This action cannot be undone.
                 </p>
              </div>
              <div className="flex gap-3">
                 <Button variant="ghost" className="w-full border border-slate-200" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                 <Button variant="danger" className="w-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-200" onClick={() => onDeleteClient(client.id)}>Delete Permanently</Button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};