import React from 'react';
import { LayoutDashboard, Users, Settings, Plus, Menu, X, Rocket, HelpCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  showAddClient: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, showAddClient }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const NavItem = ({ path, icon: Icon, label }: { path: string, icon: any, label: string }) => {
    // Check if current path starts with the nav item path
    const isActive = location.pathname === path || (path !== '/dashboard' && location.pathname.startsWith(path));
    
    return (
      <button
        onClick={() => {
          navigate(path);
          setIsMobileMenuOpen(false);
        }}
        className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all ${
          isActive 
            ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-2">
           <div className="bg-indigo-600 p-1.5 rounded-lg">
             <Rocket className="w-5 h-5 text-white" />
           </div>
           <h1 className="text-xl font-bold text-slate-800 tracking-tight">Orbit</h1>
           <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-1.5 py-0.5 rounded border border-indigo-100">BETA</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen
        ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <div className="flex items-center gap-3 hidden md:flex">
             <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
               <Rocket className="w-6 h-6 text-white" />
             </div>
             <div>
               <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">
                Orbit
               </h1>
             </div>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium hidden md:flex items-center gap-1 pl-1">
            Freelance Intelligence 
            <span className="bg-slate-100 text-slate-500 px-1 rounded text-[10px]">BETA</span>
          </p>
        </div>

        <nav className="px-4 space-y-2 mt-4">
          <NavItem path="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem path="/clients" icon={Users} label="Clients" />
          <NavItem path="/about" icon={HelpCircle} label="Guide & About" />
          <NavItem path="/settings" icon={Settings} label="Settings" />
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-50 border-t border-slate-200">
           <button 
            onClick={showAddClient}
            className="w-full flex items-center justify-center px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300 transform active:scale-95"
           >
             <Plus className="w-5 h-5 mr-2" />
             Add New Client
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-65px)] md:h-screen p-4 md:p-8">
        <div className="max-w-5xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};