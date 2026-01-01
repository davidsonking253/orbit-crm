import React, { useEffect, useState } from 'react';
import { Rocket, X, Star, Zap, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';

interface LaunchOverlayProps {
  onClose: () => void;
  title: string;
  message: string;
}

export const LaunchOverlay: React.FC<LaunchOverlayProps> = ({ onClose, title, message }) => {
  const [particles, setParticles] = useState<{id: number, left: number, delay: number, color: string}[]>([]);

  useEffect(() => {
    // Generate confetti particles
    const colors = ['bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-400', 'bg-violet-500'];
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in overflow-hidden">
      {/* CSS Confetti Effect */}
      {particles.map((p) => (
        <div 
          key={p.id}
          className={`absolute top-0 w-2 h-2 rounded-full ${p.color} animate-float`}
          style={{ 
            left: `${p.left}%`, 
            top: '-20px',
            animation: `fall ${3 + Math.random() * 2}s linear forwards`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          to { transform: translateY(110vh) rotate(720deg); }
        }
      `}</style>

      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full relative overflow-hidden animate-fade-in-up border-4 border-indigo-100">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-600 to-violet-600"></div>
        <div className="absolute top-4 left-1/2 -translate-x-1/2">
           <div className="bg-white p-4 rounded-full shadow-xl shadow-indigo-900/20 animate-bounce-subtle">
              <Rocket className="w-10 h-10 text-indigo-600" />
           </div>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white z-20 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="pt-24 pb-8 px-8 text-center relative z-10">
           <div className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 border border-amber-200">
              <Star size={12} className="fill-amber-700" /> Official Release
           </div>
           
           <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">{title}</h2>
           <p className="text-slate-600 leading-relaxed mb-8">
             {message}
           </p>

           <div className="bg-slate-50 rounded-xl p-6 text-left space-y-3 mb-8 border border-slate-100">
              <div className="flex items-center gap-3">
                 <div className="bg-emerald-100 p-1 rounded-full"><CheckCircle2 size={14} className="text-emerald-600" /></div>
                 <span className="text-sm font-medium text-slate-700">Database limits removed</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="bg-violet-100 p-1 rounded-full"><Zap size={14} className="text-violet-600" /></div>
                 <span className="text-sm font-medium text-slate-700">AI Assistant fully online</span>
              </div>
           </div>

           <Button onClick={onClose} size="lg" className="w-full py-4 text-lg shadow-xl shadow-indigo-200">
              Explore Orbit 1.0
           </Button>
        </div>
      </div>
    </div>
  );
};