
import React, { useState } from 'react';
import { STICKERS, BACKGROUNDS, FONTS, PALETTES } from '../constants';
import { CanvasAsset } from '../types';

interface SidebarProps {
  activeTool: string;
  onToolChange: (tool: string) => void;
  onAddText: (font?: string) => void;
  onAddImage: (url: string) => void;
  onSetBackground: (url: string) => void;
  currentPalette: string[];
  brushColor: string;
  onColorChange: (color: string) => void;
  onPaletteChange: (palette: string[]) => void;
  customAssets: CanvasAsset[];
  onLayerOrder: (direction: 'forward' | 'backward' | 'front' | 'back') => void;
  hasSelectedObject: boolean;
  onAudioUpload: (url: string) => void;
  audioUrl?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeTool,
  onToolChange,
  onAddText,
  onAddImage,
  onSetBackground,
  currentPalette,
  brushColor,
  onColorChange,
  onPaletteChange,
  customAssets,
  onLayerOrder,
  hasSelectedObject,
  onAudioUpload,
  audioUrl
}) => {
  const [tab, setTab] = useState<'tools' | 'stickers' | 'palette'>('tools');

  const artistStickers = customAssets.filter(a => a.type === 'sticker');
  const artistBackgrounds = customAssets.filter(a => a.type === 'background');

  const ToolButton = ({ id, label, icon }: { id: string; label: string; icon: string }) => (
    <button 
      onClick={() => onToolChange(id)}
      className={`flex flex-col items-center p-3 rounded-lg transition-colors ${activeTool === id ? 'bg-orange-100 text-orange-600' : 'hover:bg-slate-50'}`}
    >
      <img src={`https://api.iconify.design/lucide:${icon}.svg?color=${activeTool === id ? '%23e87d6b' : 'currentColor'}`} className="w-6 h-6 mb-1" alt={label} />
      <span className="text-[10px] uppercase font-bold tracking-widest">{label}</span>
    </button>
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'sticker' | 'background') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => {
        const url = f.target?.result as string;
        if (target === 'sticker') onAddImage(url);
        else onSetBackground(url);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => onAudioUpload(f.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <aside className="w-24 md:w-64 bg-white border-r flex flex-col z-10">
      <div className="flex border-b">
        {(['tools', 'stickers', 'palette'] as const).map((t) => (
          <button 
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-[10px] uppercase font-bold tracking-widest border-b-2 transition-colors ${tab === t ? 'border-black text-black' : 'border-transparent text-slate-400'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {tab === 'tools' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-2">
              <ToolButton id="select" label="Select" icon="mouse-pointer-2" />
              <ToolButton id="draw" label="Draw" icon="pencil" />
              <ToolButton id="erase" label="Eraser" icon="eraser" />
              <button onClick={() => onAddText()} className="flex flex-col items-center p-3 rounded-lg hover:bg-slate-50">
                <img src="https://api.iconify.design/lucide:type.svg" className="w-6 h-6 mb-1" alt="text" />
                <span className="text-[10px] uppercase font-bold tracking-widest">Text</span>
              </button>
            </div>

            {hasSelectedObject && (
              <div className="pt-4 border-t">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Layers</label>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => onLayerOrder('front')} className="p-2 text-[10px] border border-slate-100 hover:bg-slate-50 rounded uppercase">Front</button>
                  <button onClick={() => onLayerOrder('back')} className="p-2 text-[10px] border border-slate-100 hover:bg-slate-50 rounded uppercase">Back</button>
                  <button onClick={() => onLayerOrder('forward')} className="p-2 text-[10px] border border-slate-100 hover:bg-slate-50 rounded uppercase">Up</button>
                  <button onClick={() => onLayerOrder('backward')} className="p-2 text-[10px] border border-slate-100 hover:bg-slate-50 rounded uppercase">Down</button>
                </div>
              </div>
            )}

            <div className="pt-4 border-t">
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Audio Tool</label>
              <label className={`w-full flex items-center gap-2 p-3 rounded-lg border-2 border-dashed cursor-pointer transition-colors ${audioUrl ? 'border-orange-300 bg-orange-50' : 'border-slate-200 hover:border-black'}`}>
                <input type="file" accept="audio/*" className="hidden" onChange={handleAudioFile} />
                <img src={`https://api.iconify.design/lucide:music.svg?color=${audioUrl ? '%23e87d6b' : 'currentColor'}`} className="w-5 h-5" alt="audio" />
                <span className="text-[10px] font-bold uppercase overflow-hidden whitespace-nowrap text-ellipsis">
                  {audioUrl ? 'Audio Attached' : 'Attach Sound'}
                </span>
              </label>
            </div>

            <div className="pt-4 border-t">
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Fonts</label>
              <div className="space-y-1">
                {FONTS.map(f => (
                  <button key={f} onClick={() => onAddText(f)} className="w-full text-left p-2 hover:bg-slate-50 rounded text-sm" style={{ fontFamily: f }}>Add {f}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'stickers' && (
          <div className="space-y-8">
            <div>
               <div className="flex justify-between items-center mb-3">
                 <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">All Stickers</label>
                 <label className="cursor-pointer hover:text-black text-slate-400 text-[10px] uppercase font-bold">
                    <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => handleFileUpload(e, 'sticker')} />
                    Upload
                 </label>
               </div>
               <div className="grid grid-cols-2 gap-3">
                 {[...STICKERS, ...artistStickers].map(s => (
                   <button 
                     key={s.id} 
                     onClick={() => onAddImage(s.url)}
                     className="p-3 bg-slate-50 rounded hover:bg-orange-50 transition-colors flex items-center justify-center aspect-square shadow-sm"
                   >
                     <img src={s.url} className="w-full h-full object-contain" alt={s.name} />
                   </button>
                 ))}
               </div>
            </div>

            <div className="pt-6 border-t">
               <div className="flex justify-between items-center mb-3">
                 <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Backgrounds</label>
                 <label className="cursor-pointer hover:text-black text-slate-400 text-[10px] uppercase font-bold">
                    <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => handleFileUpload(e, 'background')} />
                    Upload
                 </label>
               </div>
               <div className="space-y-3">
                 {[...BACKGROUNDS, ...artistBackgrounds].map(b => (
                   <button 
                     key={b.id} 
                     onClick={() => onSetBackground(b.url)}
                     className="w-full h-16 bg-slate-100 rounded border-2 border-transparent hover:border-black overflow-hidden relative group"
                   >
                     <img src={b.url} className="w-full h-full object-cover opacity-60" alt={b.name} />
                     <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors"></div>
                     <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity bg-white/40">{b.name}</span>
                   </button>
                 ))}
               </div>
            </div>
          </div>
        )}

        {tab === 'palette' && (
          <div className="space-y-8">
            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-3">Colors</label>
              <div className="flex flex-wrap gap-2">
                {currentPalette.map(c => (
                  <button 
                    key={c}
                    onClick={() => onColorChange(c)}
                    className={`w-10 h-10 rounded-full border-4 ${brushColor === c ? 'border-black scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <div className="pt-6 border-t">
              <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-3">Themes</label>
              <div className="space-y-4">
                {PALETTES.map((p, i) => (
                  <button key={i} onClick={() => onPaletteChange(p)} className="flex w-full h-8 rounded-full overflow-hidden border border-slate-200">
                    {p.map(c => <div key={c} className="flex-1 h-full" style={{ backgroundColor: c }}></div>)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
