
import React from 'react';
import { UserRole } from '../types';

interface LandingPageProps {
  onNavigate: (view: string) => void;
  setUserRole: (role: UserRole) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, setUserRole }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-[#fdfaf6]">
      <header className="mb-12">
        <h1 className="text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "'Patrick Hand', cursive" }}>DIY lab</h1>
        <p className="text-xl text-slate-500 italic">for when you want to make on the internet</p>
      </header>

      <div className="relative w-full max-w-4xl mb-12 flex justify-center">
        {/* Sketchy Illustration Mockup */}
        <div className="sketch-border bg-white p-4 shadow-xl transform -rotate-1 relative overflow-hidden h-[400px] w-full max-w-2xl flex items-center justify-center">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] pointer-events-none"></div>
           <div className="flex flex-wrap justify-center gap-4 relative">
              <img src="https://api.iconify.design/lucide:scissors.svg?color=%238bb7b3" className="w-24 h-24 transform rotate-12 jitter" alt="scissors" />
              <img src="https://api.iconify.design/lucide:pen-tool.svg?color=%23e87d6b" className="w-24 h-24 transform -rotate-12 jitter" alt="pens" />
              <img src="https://api.iconify.design/lucide:sticky-note.svg?color=%23f4c47b" className="w-32 h-32 transform rotate-6 jitter" alt="scraps" />
           </div>
           <div className="absolute bottom-4 right-4 font-mono text-xs text-slate-300">handmade with digital love</div>
        </div>
      </div>

      <nav className="flex flex-row items-center gap-12 font-medium">
        <button 
          onClick={() => onNavigate('browser')}
          className="text-lg hover:text-orange-500 transition-colors"
        >
          Browse Templates
        </button>
        <button 
          onClick={() => {
            setUserRole('user');
            onNavigate('editor');
          }}
          className="bg-black text-white px-8 py-3 text-xl rounded-sm hover:scale-105 transition-transform shadow-lg"
        >
          Create Project
        </button>
        <button 
          onClick={() => {
            setUserRole('artist');
            onNavigate('artist-upload');
          }}
          className="text-lg hover:text-blue-500 transition-colors"
        >
          Artist Upload
        </button>
      </nav>
    </div>
  );
};

export default LandingPage;
