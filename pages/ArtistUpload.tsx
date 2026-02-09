
import React, { useState } from 'react';
import { User, TemplateType, CanvasAsset } from '../types';

interface ArtistUploadProps {
  user: User;
  onBack: () => void;
  onSavedTemplate: () => void;
  onAddAsset: (asset: CanvasAsset) => void;
}

const ArtistUpload: React.FC<ArtistUploadProps> = ({ user, onBack, onSavedTemplate, onAddAsset }) => {
  const [activeTab, setActiveTab] = useState<'template' | 'asset'>('template');
  const [templateType, setTemplateType] = useState<TemplateType>('Paper Doll');
  const [status, setStatus] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'sticker' | 'background') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (f) => {
        const url = f.target?.result as string;
        onAddAsset({
            id: Math.random().toString(36).substr(2, 9),
            type,
            url,
            name: file.name.split('.')[0]
        });
        setStatus(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully!`);
        setTimeout(() => setStatus(''), 3000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen p-8 bg-[#fdfaf6]">
       <div className="max-w-4xl mx-auto">
          <button onClick={onBack} className="mb-8 text-slate-500 hover:text-black flex items-center gap-2">← Home</button>
          
          <h1 className="text-5xl font-bold mb-8 italic" style={{ fontFamily: "'Patrick Hand', cursive" }}>Artist Workshop</h1>

          <div className="flex gap-4 mb-12">
             <button 
               onClick={() => setActiveTab('template')}
               className={`px-8 py-3 rounded-sm font-bold transition-all ${activeTab === 'template' ? 'bg-black text-white shadow-xl' : 'bg-white border-2 border-slate-100'}`}
             >
                Create New Template
             </button>
             <button 
               onClick={() => setActiveTab('asset')}
               className={`px-8 py-3 rounded-sm font-bold transition-all ${activeTab === 'asset' ? 'bg-black text-white shadow-xl' : 'bg-white border-2 border-slate-100'}`}
             >
                Upload Reusable Assets
             </button>
          </div>

          <div className="bg-white p-12 sketch-border shadow-xl">
            {status && <div className="mb-6 p-3 bg-green-50 text-green-700 text-sm font-bold rounded-sm border border-green-200">{status}</div>}
            
            {activeTab === 'template' ? (
              <div className="space-y-8">
                 <div className="grid grid-cols-2 gap-8">
                    <div>
                       <label className="block text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Template Name</label>
                       <input className="w-full p-4 border-2 border-slate-100 focus:border-black outline-none rounded-sm" placeholder="e.g. Vintage Doll Set" />
                    </div>
                    <div>
                       <label className="block text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Template Type</label>
                       <select 
                         value={templateType} 
                         onChange={(e) => setTemplateType(e.target.value as TemplateType)}
                         className="w-full p-4 border-2 border-slate-100 focus:border-black outline-none rounded-sm bg-white"
                       >
                          <option>Paper Doll</option>
                          <option>Singing Bear</option>
                          <option>DIY Button</option>
                          <option>Photobooth</option>
                       </select>
                    </div>
                 </div>

                 <div className="p-20 bg-slate-50 rounded-sm border-2 border-dashed border-slate-200 text-center">
                    <p className="text-slate-400 mb-4 italic">Design your template in the full canvas editor</p>
                    <button 
                      onClick={onSavedTemplate}
                      className="bg-black text-white px-10 py-4 rounded-sm font-bold shadow-lg hover:scale-105 transition-transform"
                    >
                      Open Template Designer
                    </button>
                 </div>
              </div>
            ) : (
              <div className="space-y-8">
                 <div className="grid grid-cols-2 gap-6">
                    <label className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded flex flex-col items-center justify-center p-4 hover:bg-orange-50 transition-colors cursor-pointer relative">
                       <input type="file" className="hidden" accept="image/png" onChange={(e) => handleFileUpload(e, 'sticker')} />
                       <span className="text-4xl mb-2">🎨</span>
                       <span className="text-xs font-bold uppercase">Upload Sticker</span>
                       <span className="text-[10px] text-slate-400 mt-1">PNG preferred</span>
                    </label>
                    <label className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded flex flex-col items-center justify-center p-4 hover:bg-orange-50 transition-colors cursor-pointer relative">
                       <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'background')} />
                       <span className="text-4xl mb-2">🖼️</span>
                       <span className="text-xs font-bold uppercase">Upload Background</span>
                       <span className="text-[10px] text-slate-400 mt-1">Full size textures</span>
                    </label>
                 </div>

                 <div className="pt-8 border-t text-center">
                    <p className="text-slate-500 mb-6 italic">Assets uploaded here will be available to all DIY lab creators.</p>
                 </div>
              </div>
            )}
          </div>
       </div>
    </div>
  );
};

export default ArtistUpload;
