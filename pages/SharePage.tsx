
import React, { useState } from 'react';
import { Project } from '../types';

interface SharePageProps {
  project: Project;
  onUpdateProject: (p: Project) => void;
  onBack: () => void;
}

const SharePage: React.FC<SharePageProps> = ({ project, onUpdateProject, onBack }) => {
  const [message, setMessage] = useState(project.message || '');
  const [copied, setCopied] = useState(false);
  const shareLink = `${window.location.origin}/#gift/${project.id}`;

  const handleCopy = () => {
    // Save message to project before sharing
    onUpdateProject({ ...project, message });
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen p-8 flex items-center justify-center bg-[#fdfaf6]">
        <div className="max-w-2xl w-full">
            <button onClick={onBack} className="mb-8 text-slate-500 hover:text-black">← Back to confirmation</button>
            
            <div className="bg-white p-12 shadow-2xl sketch-border space-y-8">
                <h1 className="text-4xl font-bold" style={{ fontFamily: "'Patrick Hand', cursive" }}>Add a note to your gift</h1>
                
                <div>
                    <label className="block text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Your Message</label>
                    <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Leave a special message for your person to see"
                        className="w-full h-40 p-6 border-2 border-slate-200 focus:border-black rounded-sm outline-none text-xl resize-none paper-texture"
                    />
                </div>

                <div className="pt-8 border-t space-y-4">
                    <label className="block text-sm font-bold uppercase tracking-widest text-slate-400">Private Sharing Link</label>
                    <div className="flex gap-2">
                        <input 
                            readOnly 
                            value={shareLink}
                            className="flex-1 bg-slate-50 p-3 rounded-sm text-sm border-none focus:ring-0"
                        />
                        <button 
                            onClick={handleCopy}
                            className="bg-black text-white px-6 py-3 font-bold rounded-sm min-w-[120px]"
                        >
                            {copied ? 'Copied!' : 'Copy Link'}
                        </button>
                    </div>
                    <p className="text-sm text-slate-400 italic">Only people with this link can view your project.</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default SharePage;
