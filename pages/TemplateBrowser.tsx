
import React from 'react';
import { MOCK_TEMPLATES } from '../constants';
import { Template } from '../types';

interface TemplateBrowserProps {
  onSelect: (template: Template) => void;
  onBack: () => void;
}

const TemplateBrowser: React.FC<TemplateBrowserProps> = ({ onSelect, onBack }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex justify-between items-center mb-16">
        <button onClick={onBack} className="text-slate-400 hover:text-black flex items-center gap-2 transition-colors">
            <span className="text-2xl">←</span> Back
        </button>
        <h2 className="text-4xl font-bold italic" style={{ fontFamily: "'Patrick Hand', cursive" }}>Choose a base</h2>
        <div className="w-20"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {MOCK_TEMPLATES.map((template, idx) => (
          <div 
            key={template.id} 
            className={`relative p-8 bg-white shadow-xl cursor-pointer hover:-translate-y-2 transition-transform duration-300 sketch-border flex flex-col items-center justify-center min-h-[250px] ${idx % 2 === 0 ? 'rotate-1' : '-rotate-1'}`}
            onClick={() => onSelect(template)}
          >
            {/* Mock Tape */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 tape-mark opacity-40 z-10"></div>
            
            <div className="text-center space-y-4">
              <h3 className="font-bold text-2xl tracking-tight leading-tight">{template.title}</h3>
              <p className="text-sm text-slate-400 italic">By {template.artist_name}</p>
              <div className="pt-4">
                <div className="inline-block px-3 py-1 bg-slate-50 border border-slate-100 text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">
                  {template.template_type}
                </div>
              </div>
            </div>
            
            {/* Subtle paper texture overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
          </div>
        ))}
      </div>
      
      <div className="mt-24 text-center text-slate-300 italic text-sm tracking-wide">
        a handwritten list of possibilities...
      </div>
    </div>
  );
};

export default TemplateBrowser;
