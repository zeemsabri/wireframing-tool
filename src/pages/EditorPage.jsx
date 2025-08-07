// src/pages/EditorPage.jsx

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// Store
import useWireframeStore from '../store/useWireframeStore';

// API
import { saveDraft, publishVersion, createNewVersion, getVersionData, createWireframeAndVersion } from '../api/editorApi';

// Components
import TopBar from '../features/editor/TopBar.jsx';
import ComponentPalette from '../features/editor/ComponentPalette.jsx';
import Canvas from '../features/editor/Canvas.jsx';
import PropertiesPanel from '../features/editor/PropertiesPanel.jsx';
import VersionsSidebar from '../features/editor/VersionsSidebar.jsx';
import { COMPONENT_DEFS } from '../features/editor/componentDefinitions.jsx';

/**
 * Main editor page component
 */
const EditorPage = () => {
  const { projectId, wireframeId } = useParams();
  const navigate = useNavigate();
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [wireframeInfo, setWireframeInfo] = useState(null);
  const [currentVersionId, setCurrentVersionId] = useState(null);
  const [currentVersionNumber, setCurrentVersionNumber] = useState(null); // Added state for version number
  const [isEditingName, setIsEditingName] = useState(false);
  const [wireframeName, setWireframeName] = useState('');
  const [versionRefreshTrigger, setVersionRefreshTrigger] = useState(0);
  const mainContainerRef = useRef(null);

  const loadInitialData = useWireframeStore(state => state.loadInitialData);
  const addComponent = useWireframeStore(state => state.addComponent);
  const components = useWireframeStore(state => state.components);
  const canvasSize = useWireframeStore(state => state.canvasSize);

  // Load initial data from API or set a default state for new wireframes
  useEffect(() => {
    const fetchVersion = async () => {
      // If there is no wireframeId, this is a new wireframe, so set a default state
      if (!wireframeId) {
        setIsLoading(false);
        loadInitialData({
          components: [],
          canvasSize: { width: 1280, height: 720 },
        });
        setWireframeName('Untitled Wireframe');
        return;
      }

      // If a wireframeId exists, fetch data from the API
      try {
        setIsLoading(true);
        const data = await getVersionData(projectId, wireframeId); // API now returns a list of versions

        // Check if both wireframe and versions data exist in the response
        if (data.wireframe && data.versions && data.versions.length > 0) {
          const latestVersion = data.versions[0];

          const loadedComponents = latestVersion.data?.components || [];
          const loadedCanvasSize = latestVersion.data?.canvasSize || { width: 1280, height: 720 };

          loadInitialData({
            components: loadedComponents,
            canvasSize: loadedCanvasSize
          });
          setWireframeInfo(data.wireframe);
          setWireframeName(data.wireframe.name);
          setCurrentVersionId(latestVersion.id);
          setCurrentVersionNumber(latestVersion.version_number); // Set the version number
        }
      } catch (err) {
        console.error('Error fetching wireframe data:', err);
        setError('Failed to load wireframe data.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchVersion();
  }, [loadInitialData, projectId, wireframeId]);

  const handleAddComponent = useCallback((type) => {
    const def = COMPONENT_DEFS[type];
    if (!def || !mainContainerRef.current) return;
    const { width, height } = mainContainerRef.current.getBoundingClientRect();
    const GRID_SIZE = 20;
    const newPosition = {
      x: Math.round((mainContainerRef.current.scrollLeft + width / 2) / GRID_SIZE) * GRID_SIZE,
      y: Math.round((mainContainerRef.current.scrollTop + height / 2) / GRID_SIZE) * GRID_SIZE,
      z: (components || []).length + 1,
    };
    const newComponent = {
      id: uuidv4(),
      type,
      position: newPosition,
      size: def.default.size,
      content: def.default.content
    };
    addComponent(newComponent);
  }, [addComponent, components]);

  const handleSaveDraft = async () => {
    try {
      setIsSaving(true);
      if (wireframeId) {
        // Existing wireframe, save draft
        await saveDraft(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionNumber);
      } else {
        // New wireframe, create the first version
        const newWireframeData = await createWireframeAndVersion(projectId, { components, canvasSize }, wireframeName);
        if (newWireframeData.wireframe && newWireframeData.version) {
          navigate(`/projects/${projectId}/editor/${newWireframeData.wireframe.id}`);
          // Set new state based on API response
          setWireframeInfo(newWireframeData.wireframe);
          setCurrentVersionId(newWireframeData.version.id);
          setCurrentVersionNumber(newWireframeData.version.version_number);
          setWireframeName(newWireframeData.wireframe.name);
        }
      }
    } catch (error) {
      console.error('Error saving draft:', error);
    } finally {
      setIsSaving(false);
      setVersionRefreshTrigger(prev => prev + 1);
    }
  };

  const handlePublish = async () => {
    if (!wireframeId || !currentVersionNumber) return;
    try {
      setIsSaving(true);
      await publishVersion(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionNumber);
    } catch (error) {
      console.error('Error publishing version:', error);
    } finally {
      setIsSaving(false);
      setVersionRefreshTrigger(prev => prev + 1);
    }
  };

  const handleNewVersion = async () => {
    if (!wireframeId || !currentVersionNumber) return;
    try {
      setIsSaving(true);
      await createNewVersion(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionNumber);
    } catch (error) {
      console.error('Error creating new version:', error);
    } finally {
      setIsSaving(false);
      setVersionRefreshTrigger(prev => prev + 1);
    }
  };

  const handleVersionSelect = (id, versionNumber) => {
    setCurrentVersionId(id);
    setCurrentVersionNumber(versionNumber);
  };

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

  if (error) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
          <p className="text-red-500">{error}</p>
        </div>
    );
  }

  return (
      <>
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
              hasWireframeId={!!wireframeId} // Pass prop to disable buttons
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
                      <VersionsSidebar
                          projectId={projectId}
                          wireframeId={wireframeId}
                          onVersionSelect={handleVersionSelect}
                          currentVersionId={currentVersionId}
                          refreshTrigger={versionRefreshTrigger}
                      />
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
