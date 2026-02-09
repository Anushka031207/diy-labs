
import React, { useState, useEffect } from 'react';
import { User, Project, Template, UserRole, CanvasAsset } from './types';
import LandingPage from './pages/LandingPage';
import TemplateBrowser from './pages/TemplateBrowser';
import EditorPage from './pages/EditorPage';
import SaveConfirmation from './pages/SaveConfirmation';
import SharePage from './pages/SharePage';
import RecipientView from './pages/RecipientView';
import ArtistUpload from './pages/ArtistUpload';

type View = 'landing' | 'browser' | 'editor' | 'save' | 'share' | 'recipient' | 'artist-upload';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [user, setUser] = useState<User>({ id: 'u1', name: 'Guest', role: 'user' });
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);
  
  // Persistence state
  const [customAssets, setCustomAssets] = useState<CanvasAsset[]>(() => {
    const saved = localStorage.getItem('diy_lab_custom_assets');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('diy_lab_custom_assets', JSON.stringify(customAssets));
  }, [customAssets]);

  // Sync with Hash for routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('gift/')) {
        const id = hash.split('/')[1];
        setShareId(id);
        setCurrentView('recipient');
      } else if (hash === '') {
        // If we were in recipient view and hash cleared, go back to landing
        setCurrentView(prev => prev === 'recipient' ? 'landing' : prev);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: View) => {
    setCurrentView(view);
    if (view !== 'recipient') {
        window.location.hash = '';
    }
  };

  const handleStartProject = (template: Template | null) => {
    setSelectedTemplate(template);
    setCurrentProject(null); // Ensure no old project state persists when starting fresh
    navigateTo('editor');
  };

  const handleSave = (project: Project) => {
    // Persist project temporarily for sharing link to work
    const projects = JSON.parse(localStorage.getItem('diy_lab_projects') || '{}');
    projects[project.id] = project;
    localStorage.setItem('diy_lab_projects', JSON.stringify(projects));
    
    setCurrentProject(project);
    navigateTo('save');
  };

  const handleShareUpdate = (project: Project) => {
    const projects = JSON.parse(localStorage.getItem('diy_lab_projects') || '{}');
    projects[project.id] = project;
    localStorage.setItem('diy_lab_projects', JSON.stringify(projects));
    setCurrentProject(project);
  };

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return (
          <LandingPage 
            onNavigate={(view) => {
                if (view === 'editor') handleStartProject(null);
                else navigateTo(view as View);
            }} 
            setUserRole={(role) => setUser(prev => ({ ...prev, role }))}
          />
        );
      case 'browser':
        return <TemplateBrowser onSelect={handleStartProject} onBack={() => navigateTo('landing')} />;
      case 'editor':
        return (
          <EditorPage 
            user={user} 
            template={selectedTemplate} 
            project={currentProject} // Pass active project to retain state during re-edits
            customAssets={customAssets}
            onSave={handleSave} 
            onExit={() => {
              setCurrentProject(null);
              navigateTo('landing');
            }} 
          />
        );
      case 'save':
        return currentProject ? (
          <SaveConfirmation 
            project={currentProject} 
            onShare={() => navigateTo('share')} 
            onEdit={() => navigateTo('editor')} 
          />
        ) : null;
      case 'share':
        return currentProject ? (
          <SharePage 
            project={currentProject} 
            onUpdateProject={handleShareUpdate}
            onBack={() => navigateTo('save')}
          />
        ) : null;
      case 'recipient':
        return <RecipientView shareId={shareId || ''} onGoHome={() => navigateTo('landing')} />;
      case 'artist-upload':
        return (
          <ArtistUpload 
            user={user} 
            onBack={() => navigateTo('landing')} 
            onSavedTemplate={() => navigateTo('browser')} 
            onAddAsset={(asset) => setCustomAssets(prev => [...prev, asset])}
          />
        );
      default:
        return <LandingPage onNavigate={(v) => navigateTo(v as View)} setUserRole={() => {}} />;
    }
  };

  return (
    <div className="min-h-screen selection:bg-orange-200">
      {renderView()}
    </div>
  );
};

export default App;
