import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// API
import { getVersionData, saveDraft, publishVersion, createNewVersion, getComponents } from '../api/editorApi';

// Store
import useWireframeStore from '../store/useWireframeStore';

// Components
import TopBar from '../features/editor/TopBar';
import ComponentPalette from '../features/editor/ComponentPalette';
import Canvas from '../features/editor/Canvas';
import PropertiesPanel from '../features/editor/PropertiesPanel';
import VersionsSidebar from '../features/editor/VersionsSidebar';
import AddComponentModal from '../features/editor/AddComponentModal'; // New Import

/**
 * Main editor page component
 */
const EditorPage = () => {
  const { projectId, wireframeId } = useParams();
  const navigate = useNavigate();

  // Local state
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(false);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [wireframeInfo, setWireframeInfo] = useState(null);
  const [currentVersionId, setCurrentVersionId] = useState('latest');
  const [isEditingName, setIsEditingName] = useState(false);
  const [wireframeName, setWireframeName] = useState('');
  const [versionRefreshTrigger, setVersionRefreshTrigger] = useState(0);
  const [isAddComponentModalOpen, setIsAddComponentModalOpen] = useState(false);
  const [componentDefs, setComponentDefs] = useState(null); // Dynamic component definitions

  // Refs
  const mainContainerRef = useRef(null);

  // Store actions
  const loadInitialData = useWireframeStore(state => state.loadInitialData);
  const addComponent = useWireframeStore(state => state.addComponent);
  const components = useWireframeStore(state => state.components);
  const canvasSize = useWireframeStore(state => state.canvasSize);

  // Fetch dynamic components on mount
  const fetchComponents = useCallback(async () => {
    try {
      const fetchedComponentsArray = await getComponents();
      // Transform the array into an object keyed by 'type'
      const transformedComponents = fetchedComponentsArray.reduce((acc, component) => {
        acc[component.type] = component;
        return acc;
      }, {});
      setComponentDefs(transformedComponents);
    } catch (err) {
      console.error("Failed to fetch components", err);
      setError("Could not load dynamic components. Please refresh the page.");
    }
  }, []);

  useEffect(() => {
    fetchComponents();
  }, [fetchComponents]);


  // Check URL for wireframe data passed from dashboard
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const wireframeData = searchParams.get('wireframeData');

    if (wireframeData && projectId && wireframeId) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(wireframeData));
        const wireframe = parsedData.wireframe || parsedData;
        const version = parsedData.version || null;

        if (wireframe) {
          setWireframeInfo({ id: wireframe.id, projectId: wireframe.project_id, name: wireframe.name, version: version });
          setWireframeName(wireframe.name);
          if (version) setCurrentVersionId(version.id);

          const versionToUse = version || {
            wireframe_id: wireframe.id,
            version_number: 1,
            data: { canvasSize: { width: 1280, height: 720 }, components: [] },
            status: "draft"
          };

          loadInitialData({
            components: versionToUse?.data?.components || [],
            canvasSize: versionToUse?.data?.canvasSize || { width: 1280, height: 720 },
            version: versionToUse
          });

          setIsLoading(false);

          const url = new URL(window.location.href);
          url.searchParams.delete('wireframeData');
          window.history.replaceState({}, '', url);

          return;
        }
      } catch (err) {
        console.error('Error parsing wireframe data from URL:', err);
      }
    }
  }, [projectId, wireframeId, loadInitialData]);

  // Load wireframe data
  const loadWireframeData = useCallback(async (versionId = 'latest') => {
    if (!wireframeId) return;
    try {
      setIsLoading(true);
      setError(null);
      const response = await getVersionData(projectId, wireframeId, versionId);
      const { wireframe, version } = response;

      if (!wireframe || !version) throw new Error('Invalid response format');

      setWireframeInfo({ id: wireframe.id, projectId: wireframe.project_id, name: wireframe.name, version: version });
      setWireframeName(wireframe.name);
      if (versionId !== 'latest') setCurrentVersionId(versionId);
      else if (version) setCurrentVersionId(version.id);

      loadInitialData({
        components: version.data?.components || [],
        canvasSize: version.data?.canvasSize || { width: 1920, height: 1080 },
        version: version
      });
    } catch (err) {
      console.error('Error loading wireframe:', err);
      setError('Failed to load wireframe data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [wireframeId, projectId, loadInitialData]);

  useEffect(() => {
    if (projectId && wireframeId) {
      loadWireframeData();
    }
  }, [loadWireframeData, projectId, wireframeId]);

  // Handle adding a component
  const handleAddComponent = useCallback((type) => {
    if (!componentDefs) return;
    const def = componentDefs[type]; // This now correctly accesses the definition by type
    if (!def || !mainContainerRef.current) return;

    const { width, height } = mainContainerRef.current.getBoundingClientRect();
    const GRID_SIZE = 20;
    const newPosition = {
      x: Math.round((mainContainerRef.current.scrollLeft + width / 2) / GRID_SIZE) * GRID_SIZE,
      y: Math.round((mainContainerRef.current.scrollTop + height / 2) / GRID_SIZE) * GRID_SIZE
    };

    const newComponent = {
      id: uuidv4(),
      type,
      position: newPosition,
      ...def.default // Use the 'default' property from the fetched definition
    };
    addComponent(newComponent);
  }, [addComponent, componentDefs]);

  const handleSaveDraft = async () => {
    if (!wireframeId) return;
    setIsSaving(true);
    try {
      const data = { components, canvasSize };
      const response = await saveDraft(projectId, wireframeId, data, wireframeName, currentVersionId);
      const { version } = response.data;
      if (!version) throw new Error('Invalid response format');
      setWireframeInfo(prev => ({ ...prev, name: wireframeName, version: version }));
      setCurrentVersionId(version.id);
      setVersionRefreshTrigger(prev => prev + 1);
    } catch (err) {
      setError('Failed to save draft.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!wireframeId) return;
    setIsSaving(true);
    try {
      const data = { components, canvasSize };
      const response = await publishVersion(projectId, wireframeId, data, wireframeName, currentVersionId);
      const { version } = response.data;
      if (!version) throw new Error('Invalid response format');
      setWireframeInfo(prev => ({ ...prev, name: wireframeName, version: version }));
      setCurrentVersionId(version.id);
      setVersionRefreshTrigger(prev => prev + 1);
    } catch (err) {
      setError('Failed to publish version.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleNewVersion = async () => {
    if (!wireframeId) return;
    setIsSaving(true);
    try {
      const data = { components, canvasSize };
      const response = await createNewVersion(projectId, wireframeId, data, wireframeName, currentVersionId);
      const { version } = response.data;
      if (!version) throw new Error('Invalid response format');
      setWireframeInfo(prev => ({ ...prev, name: wireframeName, version: version }));
      setCurrentVersionId(version.id);
      setVersionRefreshTrigger(prev => prev + 1);
    } catch (err) {
      setError('Failed to create new version.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleVersionSelect = (versionId) => loadWireframeData(versionId);
  const handleBackToDashboard = useCallback(() => navigate('/'), [navigate]);
  const handleStartEditingName = useCallback(() => setIsEditingName(true), []);
  const handleNameChange = useCallback((newName) => setWireframeName(newName), []);
  const handleFinishEditingName = useCallback(() => {
    setIsEditingName(false);
    if (wireframeInfo && wireframeName !== wireframeInfo.name) {
      setWireframeInfo(prev => ({ ...prev, name: wireframeName }));
    }
  }, [wireframeInfo, wireframeName]);

  if ((isLoading && !wireframeInfo) || !componentDefs) {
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
            isOpen={isAddComponentModalOpen}
            onClose={() => setIsAddComponentModalOpen(false)}
            onComponentAdded={fetchComponents}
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
                    <ComponentPalette
                        components={componentDefs}
                        onAddComponent={handleAddComponent}
                        onOpenAddComponentModal={() => setIsAddComponentModalOpen(true)}
                    />
                )}
              </div>
            </aside>
            <main ref={mainContainerRef} className="flex-grow bg-slate-100 overflow-auto">
              {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4">
                    <p className="text-sm font-medium text-red-700">{error}</p>
                    <button onClick={() => loadWireframeData()} className="mt-3 px-3 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-800 rounded">Try Again</button>
                  </div>
              )}
              <Canvas componentDefs={componentDefs} />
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
                      <PropertiesPanel componentDefs={componentDefs} />
                      {wireframeId && <VersionsSidebar projectId={projectId} wireframeId={wireframeId} onVersionSelect={handleVersionSelect} currentVersionId={currentVersionId} refreshTrigger={versionRefreshTrigger} />}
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
