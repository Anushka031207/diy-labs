
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { User, Template, Project, CanvasAsset } from '../types';
import Sidebar from '../components/Sidebar';
import { PALETTES } from '../constants';

declare const fabric: any;

interface EditorPageProps {
  user: User;
  template: Template | null;
  project?: Project | null; // Optional existing project for re-editing
  customAssets: CanvasAsset[];
  onSave: (project: Project) => void;
  onExit: () => void;
}

const EditorPage: React.FC<EditorPageProps> = ({ user, template, project, customAssets, onSave, onExit }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvas = useRef<any>(null);
  const [activeTool, setActiveTool] = useState<string>('select');
  const [projectName, setProjectName] = useState<string>(
    project ? (template ? `${template.title} (Draft)` : 'Untitled DIY') : (template ? `${template.title} (Draft)` : 'Untitled DIY')
  );
  const [currentPalette, setCurrentPalette] = useState(PALETTES[0]);
  const [brushColor, setBrushColor] = useState(PALETTES[0][0]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [audioUrl, setAudioUrl] = useState<string | undefined>(project?.audio_url);
  const [hasSelectedObject, setHasSelectedObject] = useState(false);

  const saveToHistory = useCallback(() => {
    if (!fabricCanvas.current) return;
    const json = JSON.stringify(fabricCanvas.current.toJSON());
    setHistory(prev => {
        const newHist = prev.slice(0, historyIndex + 1);
        newHist.push(json);
        if (newHist.length > 50) newHist.shift();
        return newHist;
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  }, [historyIndex]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#fdfaf6',
      isDrawingMode: false,
    });

    fabricCanvas.current = canvas;

    // Prioritize re-hydrating from an existing project state if it exists
    if (project?.canvas_state) {
      canvas.loadFromJSON(project.canvas_state, () => {
        canvas.renderAll();
        // After initial load, establish baseline history
        const json = JSON.stringify(canvas.toJSON());
        setHistory([json]);
        setHistoryIndex(0);
      });
    } else if (template?.canvas_state) {
      canvas.loadFromJSON(template.canvas_state, () => {
        canvas.renderAll();
        saveToHistory();
      });
    } else if (template && template.preview_image) {
        fabric.Image.fromURL(template.preview_image, (img: any) => {
            img.scaleToWidth(400);
            canvas.add(img);
            canvas.centerObject(img);
            canvas.renderAll();
            saveToHistory();
        }, { crossOrigin: 'anonymous' });
    } else {
        // Empty state
        saveToHistory();
    }

    canvas.on('object:modified', saveToHistory);
    canvas.on('path:created', saveToHistory);
    
    canvas.on('selection:created', () => setHasSelectedObject(true));
    canvas.on('selection:updated', () => setHasSelectedObject(true));
    canvas.on('selection:cleared', () => setHasSelectedObject(false));

    return () => {
      canvas.dispose();
    };
  }, []); // Only run once on mount

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      fabricCanvas.current.loadFromJSON(history[newIndex], () => {
        fabricCanvas.current.renderAll();
        setHistoryIndex(newIndex);
      });
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      fabricCanvas.current.loadFromJSON(history[newIndex], () => {
        fabricCanvas.current.renderAll();
        setHistoryIndex(newIndex);
      });
    }
  };

  const handleDelete = () => {
    const canvas = fabricCanvas.current;
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length) {
      activeObjects.forEach((obj: any) => canvas.remove(obj));
      canvas.discardActiveObject();
      canvas.renderAll();
      saveToHistory();
    }
  };

  const handleToolChange = (tool: string) => {
    setActiveTool(tool);
    const canvas = fabricCanvas.current;
    if (!canvas) return;

    canvas.isDrawingMode = tool === 'draw';
    if (canvas.isDrawingMode) {
      canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
      canvas.freeDrawingBrush.width = 5;
      canvas.freeDrawingBrush.color = brushColor;
    }

    if (tool === 'erase') {
        canvas.isDrawingMode = true;
        canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
        canvas.freeDrawingBrush.width = 30;
        canvas.freeDrawingBrush.color = '#fdfaf6';
    }
  };

  const addText = (fontFamily = 'DM Sans') => {
    const text = new fabric.IText('Type here...', {
      left: 100,
      top: 100,
      fontFamily,
      fontSize: 40,
      fill: brushColor
    });
    fabricCanvas.current.add(text);
    fabricCanvas.current.setActiveObject(text);
    saveToHistory();
  };

  const addImage = (url: string) => {
    fabric.Image.fromURL(url, (img: any) => {
      img.scaleToWidth(200);
      img.set({
        shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.1)', blur: 10, offsetX: 5, offsetY: 5 })
      });
      fabricCanvas.current.add(img);
      fabricCanvas.current.setActiveObject(img);
      saveToHistory();
    }, { crossOrigin: 'anonymous' });
  };

  const setBackground = (url: string) => {
    const canvas = fabricCanvas.current;
    if (!canvas) return;

    fabric.Image.fromURL(url, (img: any) => {
        canvas.setBackgroundImage(img, () => {
            canvas.renderAll();
            saveToHistory();
        }, {
            scaleX: canvas.width / img.width,
            scaleY: canvas.height / img.height,
            selectable: false,
            evented: false,
            lockMovementX: true,
            lockMovementY: true,
            originX: 'left',
            originY: 'top',
            crossOrigin: 'anonymous'
        });
    }, { crossOrigin: 'anonymous' });
  };

  const handleLayerOrder = (direction: 'forward' | 'backward' | 'front' | 'back') => {
    const canvas = fabricCanvas.current;
    const activeObject = canvas.getActiveObject();
    if (!activeObject) return;

    switch (direction) {
      case 'forward':
        canvas.bringForward(activeObject);
        break;
      case 'backward':
        canvas.sendBackwards(activeObject);
        break;
      case 'front':
        canvas.bringToFront(activeObject);
        break;
      case 'back':
        canvas.sendToBack(activeObject);
        break;
    }
    canvas.renderAll();
    saveToHistory();
  };

  const handleAudioUpload = (url: string) => {
    setAudioUrl(url);
  };

  const handleExport = () => {
    const json = JSON.stringify(fabricCanvas.current.toJSON());
    
    onSave({
        id: project?.id || Math.random().toString(36).substr(2, 9),
        template_id: template?.id || project?.template_id || null,
        user_id: user.id,
        canvas_state: json,
        created_at: project?.created_at || Date.now(),
        artist_name: template?.artist_name || project?.artist_name,
        audio_url: audioUrl,
        message: project?.message
    });
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden">
      <header className="h-14 bg-white border-b px-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <input 
            value={projectName} 
            onChange={(e) => setProjectName(e.target.value)}
            className="font-bold text-lg bg-transparent border-none focus:ring-0 focus:outline-none w-48"
          />
          <div className="h-6 w-[1px] bg-slate-200"></div>
          <div className="flex gap-2">
            <button onClick={handleUndo} className="p-2 hover:bg-slate-100 rounded transition-colors" title="Undo">↺</button>
            <button onClick={handleRedo} className="p-2 hover:bg-slate-100 rounded transition-colors" title="Redo">↻</button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasSelectedObject && (
            <div className="flex items-center gap-1 mr-4 border-r pr-4">
              <button onClick={() => handleLayerOrder('front')} className="p-1.5 hover:bg-slate-50 rounded" title="Bring to Front">
                <img src="https://api.iconify.design/lucide:chevrons-up.svg" className="w-4 h-4" alt="front" />
              </button>
              <button onClick={() => handleLayerOrder('forward')} className="p-1.5 hover:bg-slate-50 rounded" title="Bring Forward">
                <img src="https://api.iconify.design/lucide:chevron-up.svg" className="w-4 h-4" alt="up" />
              </button>
              <button onClick={() => handleLayerOrder('backward')} className="p-1.5 hover:bg-slate-50 rounded" title="Send Backward">
                <img src="https://api.iconify.design/lucide:chevron-down.svg" className="w-4 h-4" alt="down" />
              </button>
              <button onClick={() => handleLayerOrder('back')} className="p-1.5 hover:bg-slate-50 rounded" title="Send to Back">
                <img src="https://api.iconify.design/lucide:chevrons-down.svg" className="w-4 h-4" alt="back" />
              </button>
              <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>
              <button 
                onClick={handleDelete}
                className="flex items-center gap-1 text-red-500 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                title="Delete Selected"
              >
                <img src="https://api.iconify.design/lucide:trash-2.svg?color=%23ef4444" className="w-4 h-4" alt="trash" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Delete</span>
              </button>
            </div>
          )}
          
          <div className="flex items-center gap-4">
            <button onClick={handleExport} className="bg-black text-white px-6 py-2 rounded-sm text-sm font-bold shadow-sm hover:scale-105 transition-transform">Save Project</button>
            <button onClick={onExit} className="text-slate-400 hover:text-black p-2 transition-colors">✕</button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          activeTool={activeTool}
          onToolChange={handleToolChange}
          onAddText={addText}
          onAddImage={addImage}
          onSetBackground={setBackground}
          currentPalette={currentPalette}
          brushColor={brushColor}
          onColorChange={setBrushColor}
          onPaletteChange={setCurrentPalette}
          customAssets={customAssets}
          onLayerOrder={handleLayerOrder}
          hasSelectedObject={hasSelectedObject}
          onAudioUpload={handleAudioUpload}
          audioUrl={audioUrl}
        />

        <main className="flex-1 overflow-auto flex items-center justify-center p-8 bg-[#e5e7eb] paper-texture">
          <div className="bg-white shadow-2xl relative">
            <div className="absolute -inset-4 border-8 border-white pointer-events-none shadow-inner opacity-50"></div>
            <canvas ref={canvasRef} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditorPage;
