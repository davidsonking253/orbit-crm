import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { ClientList } from './views/ClientList';
import { ClientDetail } from './views/ClientDetail';
import { Onboarding } from './views/Onboarding';
import { LandingPage } from './views/LandingPage';
import { Settings } from './views/Settings';
import { About } from './views/About'; // Import new About page
import { WaitlistModal } from './components/WaitlistModal';
import { FeedbackModal } from './components/FeedbackModal'; // Import Feedback Modal
import { LaunchOverlay } from './components/LaunchOverlay';
import { AppState, Client, Interaction, ClientStatus } from './types';
import { loadState, saveState, generateId } from './services/storage';
import { checkRemoteConfig } from './services/remoteConfig';
import { X } from 'lucide-react';

// Wrapper to inject parameters into ClientDetail
const ClientDetailWrapper: React.FC<{ 
  state: AppState; 
  onUpdateClient: (c: Client) => void;
  onDeleteClient: (id: string) => void;
  onAddInteraction: (i: Interaction) => void;
  triggerWaitlist: (src: string) => void;
}> = ({ state, onUpdateClient, onDeleteClient, onAddInteraction, triggerWaitlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const client = state.clients.find(c => c.id === id);
  const interactions = state.interactions.filter(i => i.clientId === id);

  if (!client) return <Navigate to="/dashboard" replace />;

  return (
    <ClientDetail 
      client={client}
      interactions={interactions}
      isPro={state.userSettings.isPro}
      onBack={() => navigate(-1)}
      onUpdateClient={onUpdateClient}
      onDeleteClient={(id) => { onDeleteClient(id); navigate('/dashboard'); }}
      onAddInteraction={onAddInteraction}
      onShowWaitlist={() => triggerWaitlist('AI Feature Lock')}
    />
  );
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(loadState());
  
  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [waitlistSource, setWaitlistSource] = useState('Unknown');
  
  // Launch Announcement State
  const [showLaunchOverlay, setShowLaunchOverlay] = useState(false);
  const [launchConfig, setLaunchConfig] = useState<{title: string, message: string} | null>(null);

  const [newClientName, setNewClientName] = useState('');
  const [newClientRevenue, setNewClientRevenue] = useState('');

  const navigate = useNavigate();

  // Helper to open waitlist
  const triggerWaitlist = (source: string) => {
    setWaitlistSource(source);
    setShowWaitlistModal(true);
  };

  // Streak Logic, Persist, and REMOTE CONFIG CHECK
  useEffect(() => {
    // 1. Update Streak
    setAppState(current => {
      const today = new Date().toISOString().split('T')[0];
      const { lastVisit, streak } = current.userSettings;
      
      if (lastVisit === today) return current;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      const newStreak = (lastVisit === yesterdayStr) ? streak + 1 : 1;
      
      return {
        ...current,
        userSettings: {
          ...current.userSettings,
          lastVisit: today,
          streak: newStreak
        }
      };
    });

    // 2. Check for Launch Announcement
    const checkForLaunch = async () => {
      const config = await checkRemoteConfig();
      // Check if we have config, if it's set to show, AND if we haven't shown it yet (stored in localStorage to prevent spam)
      const hasSeenLaunch = localStorage.getItem('orbit_seen_launch_v1');
      
      if (config?.showLaunchAnnouncement && !hasSeenLaunch) {
        setLaunchConfig({
          title: config.announcementTitle,
          message: config.announcementMessage
        });
        setShowLaunchOverlay(true);
      }
    };
    
    // Only check if we are past onboarding
    if (appState.userSettings.isOnboarded) {
      checkForLaunch();
    }

  }, []); // Run ONCE on mount

  const handleCloseLaunchOverlay = () => {
    setShowLaunchOverlay(false);
    localStorage.setItem('orbit_seen_launch_v1', 'true');
  };

  // Explicit persist effect
  useEffect(() => {
      saveState(appState);
  }, [appState]);

  const handleOnboardingComplete = (name: string, goal: number) => {
    setAppState(prev => ({
      ...prev,
      userSettings: {
        ...prev.userSettings,
        name,
        dailyRevenueGoal: goal,
        isOnboarded: true,
        streak: 1,
        lastVisit: new Date().toISOString().split('T')[0]
      }
    }));
    navigate('/dashboard');
  };

  const handleUpdateSettings = (newSettings: AppState['userSettings']) => {
    setAppState(prev => ({
      ...prev,
      userSettings: newSettings
    }));
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;

    // GATED FEATURE: Client Limit
    if (!appState.userSettings.isPro && appState.clients.length >= 3) {
      setShowAddModal(false);
      triggerWaitlist('Client Limit Reached');
      return;
    }

    const newClient: Client = {
      id: generateId(),
      name: newClientName,
      status: ClientStatus.LEAD,
      revenuePotential: newClientRevenue ? parseFloat(newClientRevenue) : 0,
      tags: [],
      createdAt: new Date().toISOString(),
      interactions: [] 
    } as any; 

    setAppState(prev => ({
      ...prev,
      clients: [...prev.clients, newClient]
    }));
    setNewClientName('');
    setNewClientRevenue('');
    setShowAddModal(false);
    navigate(`/clients/${newClient.id}`);
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setAppState(prev => ({
      ...prev,
      clients: prev.clients.map(c => c.id === updatedClient.id ? updatedClient : c)
    }));
  };

  const handleDeleteClient = (id: string) => {
    setAppState(prev => ({
      ...prev,
      clients: prev.clients.filter(c => c.id !== id),
      interactions: prev.interactions.filter(i => i.clientId !== id)
    }));
  };

  const handleAddInteraction = (interaction: Interaction) => {
    setAppState(prev => ({
      ...prev,
      interactions: [...prev.interactions, interaction]
    }));
  };

  const handleResetData = () => {
    if(window.confirm("Are you sure? All clients will be deleted permanently.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const isOnboarded = appState.userSettings.isOnboarded;

  return (
    <>
      <Routes>
        {/* Landing Page */}
        <Route path="/landing" element={
          <LandingPage 
            onGetStarted={() => {
              if (isOnboarded) {
                navigate('/dashboard');
              } else {
                navigate('/onboarding');
              }
            }} 
            onShowWaitlist={() => triggerWaitlist('Landing Page')}
          />
        } />

        {/* Onboarding */}
        <Route path="/onboarding" element={
          <Onboarding onComplete={handleOnboardingComplete} />
        } />

        {/* Root Redirect */}
        <Route path="/" element={
           isOnboarded ? <Navigate to="/dashboard" replace /> : <Navigate to="/landing" replace />
        } />

        {/* Protected App Routes */}
        <Route element={
          <Layout 
             showAddClient={() => setShowAddModal(true)}
          >
             <div /> 
          </Layout>
        }>
        </Route>
        
        <Route path="/dashboard" element={
           <Layout showAddClient={() => setShowAddModal(true)}>
             <Dashboard 
               state={appState} 
               onClientClick={(id) => navigate(`/clients/${id}`)} 
               onAddClient={() => setShowAddModal(true)}
             />
           </Layout>
        } />

        <Route path="/clients" element={
           <Layout showAddClient={() => setShowAddModal(true)}>
             <ClientList 
               clients={appState.clients} 
               onClientClick={(id) => navigate(`/clients/${id}`)} 
             />
           </Layout>
        } />

        <Route path="/clients/:id" element={
           <Layout showAddClient={() => setShowAddModal(true)}>
             <ClientDetailWrapper 
               state={appState}
               onUpdateClient={handleUpdateClient}
               onDeleteClient={handleDeleteClient}
               onAddInteraction={handleAddInteraction}
               triggerWaitlist={triggerWaitlist}
             />
           </Layout>
        } />

        <Route path="/about" element={
           <Layout showAddClient={() => setShowAddModal(true)}>
             <About onShowFeedback={() => setShowFeedbackModal(true)} />
           </Layout>
        } />

        <Route path="/settings" element={
           <Layout showAddClient={() => setShowAddModal(true)}>
             <Settings 
               state={appState}
               onUpdateSettings={handleUpdateSettings}
               onResetData={handleResetData}
               onShowWaitlist={() => triggerWaitlist('Settings Upgrade')}
             />
           </Layout>
        } />
      </Routes>

      {/* Global Waitlist Modal */}
      {showWaitlistModal && (
        <WaitlistModal 
          onClose={() => setShowWaitlistModal(false)} 
          source={waitlistSource} 
        />
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <FeedbackModal
          onClose={() => setShowFeedbackModal(false)}
        />
      )}

      {/* Launch Celebration Modal (Remote Config) */}
      {showLaunchOverlay && launchConfig && (
        <LaunchOverlay 
          onClose={handleCloseLaunchOverlay}
          title={launchConfig.title}
          message={launchConfig.message}
        />
      )}

      {/* Quick Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Add New Client</h2>
            
            {!appState.userSettings.isPro && appState.clients.length >= 3 && (
               <div className="bg-amber-50 text-amber-800 text-xs p-3 rounded-lg mb-4 border border-amber-100 flex items-start">
                  <span className="font-bold mr-1">Note:</span> Free plan limited to 3 clients. Adding another will trigger Pro upgrade request.
               </div>
            )}

            <form onSubmit={handleAddClient}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Client Name / Company <span className="text-rose-500">*</span></label>
                <input 
                  autoFocus
                  type="text" 
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Acme Corp"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1">Estimated Revenue ($)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="0.00"
                  value={newClientRevenue}
                  onChange={(e) => setNewClientRevenue(e.target.value)}
                />
                <p className="text-xs text-slate-400 mt-1">Optional. Helps track your potential income.</p>
              </div>
              <button 
                type="submit"
                disabled={!newClientName}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors disabled:opacity-50"
              >
                Create Client
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default App;