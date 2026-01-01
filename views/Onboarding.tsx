import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { CheckCircle2, Zap, DollarSign, Rocket, TrendingUp } from 'lucide-react';

interface OnboardingProps {
  onComplete: (name: string, goal: number) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(10000);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10 flex flex-col items-center">
           <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-200 mb-6">
              <Rocket className="w-10 h-10 text-white" />
           </div>
           <h1 className="text-4xl font-bold text-slate-900 mb-2">Orbit</h1>
           <p className="text-slate-500 font-medium text-lg">The intelligent CRM for freelancers.</p>
        </div>

        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600 mr-4">
                  <CheckCircle2 size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">Never miss a follow-up</h3>
                  <p className="text-sm text-slate-500">Automated reminders for inactive clients.</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600 mr-4">
                  <DollarSign size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">Track Revenue Pipeline</h3>
                  <p className="text-sm text-slate-500">Visualize your potential income instantly.</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-violet-100 rounded-lg text-violet-600 mr-4">
                  <Zap size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">AI Email Assistant</h3>
                  <p className="text-sm text-slate-500">Draft professional follow-ups in seconds.</p>
                </div>
              </div>
            </div>

            <Button 
              className="w-full py-3 text-lg" 
              onClick={() => setStep(2)}
            >
              Get Started
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center">
               <h2 className="text-2xl font-bold text-slate-900">Let's set up your profile</h2>
               <p className="text-slate-500 mt-1">What should we call you?</p>
            </div>
            <div>
              <input 
                autoFocus
                type="text" 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-lg text-center"
                placeholder="Your First Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && name && setStep(3)}
              />
            </div>
            <Button 
              className="w-full py-3 text-lg" 
              disabled={!name} 
              onClick={() => setStep(3)}
            >
              Continue
            </Button>
            <button onClick={() => setStep(1)} className="w-full text-sm text-slate-400 hover:text-slate-600">Back</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
             <div className="text-center">
               <div className="bg-emerald-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-emerald-600">
                 <TrendingUp size={32} />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Why "Revenue Potential"?</h2>
             </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-left space-y-4">
                <p className="text-slate-600 leading-relaxed font-medium">
                   Most tools only track invoices you've already sent. Orbit focuses on the future.
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                   <strong>Revenue Potential</strong> is the estimated value of every active client relationship you have. By assigning a potential value to each client, you can see if your pipeline is strong enough to hit your future goals.
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-sm text-slate-600 flex gap-3">
                   <div className="h-full w-1 bg-indigo-500 rounded-full shrink-0"></div>
                   <p>We sum up the potential of all your active clients to calculate your <strong>Pipeline Coverage</strong>.</p>
                </div>
             </div>
             <Button className="w-full py-3 text-lg" onClick={() => setStep(4)}>
               Got it, let's set a goal
             </Button>
             <button onClick={() => setStep(2)} className="w-full text-sm text-slate-400 hover:text-slate-600">Back</button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
             <div className="text-center">
               <h2 className="text-2xl font-bold text-slate-900">Set Monthly Target</h2>
               <p className="text-slate-500 mt-1">What is your monthly income goal?</p>
            </div>
             <div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
                <input 
                  autoFocus
                  type="number" 
                  className="w-full pl-8 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                  onKeyDown={(e) => e.key === 'Enter' && onComplete(name, goal)}
                />
              </div>
            </div>
            <Button 
              className="w-full py-3 text-lg" 
              onClick={() => onComplete(name, goal)}
            >
              Finish Setup
            </Button>
             <button onClick={() => setStep(3)} className="w-full text-sm text-slate-400 hover:text-slate-600">Back</button>
          </div>
        )}
      </div>
    </div>
  );
};