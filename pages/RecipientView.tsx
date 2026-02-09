
import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../types';

declare const fabric: any;

interface RecipientViewProps {
  shareId: string;
  onGoHome: () => void;
}

const RecipientView: React.FC<RecipientViewProps> = ({ shareId, onGoHome }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const projects = JSON.parse(localStorage.getItem('diy_lab_projects') || '{}');
    const p = projects[shareId];
    if (p) {
        setProject(p);
    }
    setLoading(false);
  }, [shareId]);

  useEffect(() => {
    if (project && canvasRef.current) {
        const canvas = new fabric.StaticCanvas(canvasRef.current, {
            width: 800,
            height: 600,
            backgroundColor: '#fdfaf6'
        });
        canvas.loadFromJSON(project.canvas_state, canvas.renderAll.bind(canvas));
        return () => canvas.dispose();
    }
  }, [project]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (loading) return <div className="p-20 text-center text-slate-400 italic">Finding your gift...</div>;

  if (!project) return (
      <div className="min-h-screen bg-[#fdfaf6] p-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl mb-4">Gift not found!</h2>
          <p className="text-slate-500 mb-8">This link might be broken or the project was removed.</p>
          <button onClick={onGoHome} className="bg-black text-white px-8 py-3 rounded-sm">Go to DIY Lab</button>
      </div>
  );

  return (
    <div className="min-h-screen bg-[#fdfaf6] p-8 flex flex-col items-center">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold italic mb-2 cursor-pointer" style={{ fontFamily: "'Patrick Hand', cursive" }} onClick={onGoHome}>DIY lab</h1>
        <p className="text-slate-400">Someone sent you something handmade.</p>
      </header>

      <main className="max-w-4xl w-full flex flex-col items-center gap-12">
        <div className="bg-white p-8 shadow-2xl sketch-border transform -rotate-1 w-full flex items-center justify-center relative overflow-hidden">
           <canvas ref={canvasRef} className="max-w-full" />
           <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
           
           {project.audio_url && (
             <div className="absolute top-4 right-4 z-10">
                <button 
                  onClick={toggleAudio}
                  className="bg-white/80 backdrop-blur p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center border-2 border-black"
                >
                  <img 
                    src={`https://api.iconify.design/lucide:${isPlaying ? 'pause' : 'play'}.svg`} 
                    className="w-8 h-8" 
                    alt="audio toggle" 
                  />
                </button>
                <audio 
                  ref={audioRef} 
                  src={project.audio_url} 
                  onEnded={() => setIsPlaying(false)}
                />
             </div>
           )}
        </div>

        {project.message && (
            <div className="bg-white/60 p-12 max-w-xl w-full border-l-4 border-orange-200">
               <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-orange-400 mb-4">The Note</h3>
               <p className="text-2xl leading-relaxed italic" style={{ fontFamily: "'Patrick Hand', cursive" }}>
                 "{project.message}"
               </p>
            </div>
        )}

        <div className="mt-12">
           <button 
             onClick={onGoHome}
             className="text-slate-500 hover:text-black border-b border-slate-300 pb-1"
           >
             Make your own at DIY Lab
           </button>
        </div>
      </main>
    </div>
  );
};

export default RecipientView;
