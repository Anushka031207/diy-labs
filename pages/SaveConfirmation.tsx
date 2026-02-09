
import React, { useEffect, useRef } from 'react';
import { Project } from '../types';

declare const fabric: any;

interface SaveConfirmationProps {
  project: Project;
  onShare: () => void;
  onEdit: () => void;
}

const SaveConfirmation: React.FC<SaveConfirmationProps> = ({ project, onShare, onEdit }) => {
  const previewRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (previewRef.current && project.canvas_state) {
        const canvas = new fabric.StaticCanvas(previewRef.current, {
            width: 400,
            height: 500,
            backgroundColor: '#fdfaf6'
        });
        
        canvas.loadFromJSON(project.canvas_state, () => {
            // Scale content to fit preview
            const scaleX = 400 / 800;
            const scaleY = 500 / 600;
            canvas.setZoom(Math.min(scaleX, scaleY));
            canvas.renderAll();
        });

        return () => canvas.dispose();
    }
  }, [project.canvas_state]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#fdfaf6]">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="bg-white p-6 shadow-2xl sketch-border transform rotate-1">
          <h2 className="text-3xl font-bold mb-4 italic" style={{ fontFamily: "'Patrick Hand', cursive" }}>A DIY Masterpiece!</h2>
          <div className="aspect-[4/5] bg-slate-50 mb-6 flex items-center justify-center overflow-hidden relative">
             <canvas ref={previewRef} className="max-w-full max-h-full" />
             <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
          </div>
          <p className="text-slate-500 mb-2">Based on a template by</p>
          <p className="font-bold text-lg">{project.artist_name || 'DIY Lab Artist'}</p>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={onShare}
            className="w-full bg-black text-white py-4 text-xl font-bold rounded-sm shadow-xl hover:scale-105 transition-transform"
          >
            Gift Your Creation
          </button>
          <button 
            onClick={onEdit}
            className="w-full text-slate-500 hover:text-black py-2"
          >
            Wait, I want to change something
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaveConfirmation;
