import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// Store
import useWireframeStore from '../store/useWireframeStore';

// Components
import TopBar from '../features/editor/TopBar';
import ComponentPalette from '../features/editor/ComponentPalette';
import Canvas from '../features/editor/Canvas';
import PropertiesPanel from '../features/editor/PropertiesPanel';
import VersionsSidebar from '../features/editor/VersionsSidebar';
import AddComponentModal from '../features/editor/AddComponentModal';
import { COMPONENT_DEFS } from '../features/editor/componentDefinitions';

/**
 * Main editor page component
 */
const EditorPage = () => {
  const { projectId, wireframeId } = useParams();
  const navigate = useNavigate();
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(true);
  const [isLoading, setIsLoading] = useState(false); // Set to false since we don't fetch from API
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [wireframeInfo, setWireframeInfo] = useState(null);
  const [currentVersionId, setCurrentVersionId] = useState('latest');
  const [isEditingName, setIsEditingName] = useState(false);
  const [wireframeName, setWireframeName] = useState('');
  const [versionRefreshTrigger, setVersionRefreshTrigger] = useState(0);
  const [isAddComponentModalOpen, setIsAddComponentModalOpen] = useState(false);
  const mainContainerRef = useRef(null);
  const loadInitialData = useWireframeStore(state => state.loadInitialData);
  const addComponent = useWireframeStore(state => state.addComponent);
  const components = useWireframeStore(state => state.components);
  const canvasSize = useWireframeStore(state => state.canvasSize);

  // Load initial data (hardcoded for now)
  useEffect(() => {
    // This is hardcoded to avoid API calls for now.
    // In a real app, you would fetch data here.
    const initialData = {
      components: [],
      canvasSize: { width: 1920, height: 1080 },
    };
    loadInitialData(initialData);
  }, [loadInitialData]);

  const handleAddComponent = useCallback((type) => {
    const def = COMPONENT_DEFS[type];
    if (!def || !mainContainerRef.current) return;
    const { width, height } = mainContainerRef.current.getBoundingClientRect();
    const GRID_SIZE = 20;
    const newPosition = {
      x: Math.round((mainContainerRef.current.scrollLeft + width / 2) / GRID_SIZE) * GRID_SIZE,
      y: Math.round((mainContainerRef.current.scrollTop + height / 2) / GRID_SIZE) * GRID_SIZE,
      z: 1, // Default z-index
    };
    const newComponent = {
      id: uuidv4(),
      type,
      position: newPosition,
      size: def.default.size,
      content: def.default.content
    };
    addComponent(newComponent);
  }, [addComponent]);

  const handleSaveDraft = async () => { /* Logic removed as per request */ };
  const handlePublish = async () => { /* Logic removed as per request */ };
  const handleNewVersion = async () => { /* Logic removed as per request */ };
  const handleVersionSelect = (versionId) => { /* Logic removed as per request */ };
  const handleBackToDashboard = useCallback(() => navigate('/'), [navigate]);
  const handleStartEditingName = useCallback(() => setIsEditingName(true), []);
  const handleNameChange = useCallback((newName) => setWireframeName(newName), []);
  const handleFinishEditingName = useCallback(() => {
    setIsEditingName(false);
    if (wireframeInfo && wireframeName !== wireframeInfo.name) {
      setWireframeInfo(prev => ({ ...prev, name: wireframeName }));
    }
  }, [wireframeInfo, wireframeName]);

  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-slate-600">Loading Editor...</p>
        </div>
    );
  }

  return (
      <>
        <AddComponentModal
            isOpen={false} // Modal is now disabled
            onClose={() => setIsAddComponentModalOpen(false)}
            onComponentAdded={() => {}}
        />
        <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
          <TopBar
              onSaveDraft={handleSaveDraft}
              onPublish={handlePublish}
              onNewVersion={handleNewVersion}
              wireframeInfo={wireframeInfo}
              isSaving={isSaving}
              wireframeName={wireframeName}
              isEditingName={isEditingName}
              onNameChange={handleNameChange}
              onStartEditingName={handleStartEditingName}
              onFinishEditingName={handleFinishEditingName}
              onBackToDashboard={handleBackToDashboard}
          />
          <div className="flex flex-grow min-h-0">
            <aside className={`relative bg-white border-r border-slate-200 flex-shrink-0 transition-all duration-300 ease-in-out ${isLeftSidebarCollapsed ? 'w-14' : 'w-60'}`}>
              <button
                  onClick={() => setIsLeftSidebarCollapsed(!isLeftSidebarCollapsed)}
                  className="absolute top-1/2 -right-4 z-10 w-8 h-8 flex items-center justify-center bg-white border border-slate-300 rounded-full shadow-md hover:bg-slate-100 transition-colors -translate-y-1/2"
              >
                {isLeftSidebarCollapsed ? <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>}
              </button>
              <div className={`transition-opacity duration-200 overflow-y-auto h-full ${isLeftSidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                {!isLeftSidebarCollapsed && (
                    <ComponentPalette onAddComponent={handleAddComponent} />
                )}
              </div>
            </aside>
            <main ref={mainContainerRef} className="flex-grow bg-slate-100 overflow-auto">
              <Canvas />
            </main>
            <aside className={`relative bg-white border-l border-slate-200 flex-shrink-0 transition-all duration-300 ease-in-out ${isRightSidebarCollapsed ? 'w-14' : 'w-72'}`}>
              <button
                  onClick={() => setIsRightSidebarCollapsed(!isRightSidebarCollapsed)}
                  className="absolute top-1/2 -left-4 z-10 w-8 h-8 flex items-center justify-center bg-white border border-slate-300 rounded-full shadow-md hover:bg-slate-100 transition-colors -translate-y-1/2"
              >
                {isRightSidebarCollapsed ? <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>}
              </button>
              <div className={`transition-opacity duration-200 overflow-y-auto h-full ${isRightSidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                {!isRightSidebarCollapsed && (
                    <div className="divide-y divide-slate-200">
                      <PropertiesPanel />
                    </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </>
  );
};

export default EditorPage;
