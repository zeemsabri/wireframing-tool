// src/pages/EditorPage.jsx

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// Store
import useWireframeStore from '../store/useWireframeStore';

// API
import { saveDraft, publishVersion, createNewVersion, getVersionData, createWireframeAndVersion, updateWireframeName } from '../api/editorApi';

// Components
import TopBar from '../features/editor/TopBar.jsx';
import ComponentPalette from '../features/editor/ComponentPalette.jsx';
import Canvas from '../features/editor/Canvas.jsx';
import CommentsPanel from '../components/CommentsPanel.jsx';
import * as editorCommentsApi from '../api/editorCommentsApi';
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
  // Comments: editor-side (no /client-api/)
  const [comments, setComments] = useState([]);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const editorCanvasRef = useRef(null);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [wireframeInfo, setWireframeInfo] = useState(null);
  const [currentVersionId, setCurrentVersionId] = useState(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [wireframeName, setWireframeName] = useState('');
  const [versionRefreshTrigger, setVersionRefreshTrigger] = useState(0);
  const mainContainerRef = useRef(null);
  const [isSavingName, setIsSavingName] = useState(false); // New state for saving name
  const [lastSavedTime, setLastSavedTime] = useState(null);
  const autosaveTimerRef = useRef(null);
  // Touch to avoid unused-var lint when autosave is disabled
  useEffect(() => { void autosaveTimerRef.current; }, []);

  const loadInitialData = useWireframeStore(state => state.loadInitialData);
  const addComponent = useWireframeStore(state => state.addComponent);
  const components = useWireframeStore(state => state.components);
  const canvasSize = useWireframeStore(state => state.canvasSize);
  const clearState = useWireframeStore(state => state.clearState);
  const updateComponent = useWireframeStore(state => state.updateComponent);

  // Function to load wireframe data from API
  const loadWireframeData = useCallback(async (versionIdToLoad = null) => {
    if (!wireframeId) {
      setIsLoading(false);
      clearState();
      loadInitialData({
        components: [],
        canvasSize: { width: 1280, height: 720 },
      });
      setWireframeName('Untitled Wireframe');
      setWireframeInfo(null);
      setCurrentVersionId(null);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await getVersionData(projectId, wireframeId, versionIdToLoad);

      // The API is now returning a single 'version' object instead of an array
      if (data.wireframe && data.version) {
        const loadedComponents = data.version.data?.components || [];
        const loadedCanvasSize = data.version.data?.canvasSize || { width: 1280, height: 720 };

        loadInitialData({
          components: loadedComponents,
          canvasSize: loadedCanvasSize
        });
        setWireframeInfo(data.wireframe);
        setWireframeName(data.wireframe.name);
        setCurrentVersionId(data.version.id);
      } else {
        setError('Failed to load wireframe data.');
      }
    } catch (err) {
      console.error('Error fetching wireframe data:', err);
      setError('Failed to load wireframe data.');
    } finally {
      setIsLoading(false);
    }
  }, [loadInitialData, projectId, wireframeId, clearState]);

  // Load wireframe data on mount and when version is selected
  useEffect(() => {
    // capture reference to the rendered canvas DOM for view-on-canvas
    if (mainContainerRef.current) {
      const el = mainContainerRef.current.querySelector('.canvas-container');
      if (el) {
        editorCanvasRef.current = el;
      }
    }
    loadWireframeData(currentVersionId);
  }, [loadWireframeData, projectId, wireframeId, currentVersionId]);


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
    // TODO: Re-enable and fix autosave functionality.
    // The current autosave implementation is flawed. It should not be
    // triggered directly by handleAddComponent. Instead, a more robust
    // approach is needed to debounce user input and changes in the store.
    // handleAutosave();
  }, [addComponent, components]);

  const handleSaveDraft = async () => {
    try {
      setIsSaving(true);
      if (wireframeId) {
        // Existing wireframe, save draft
        await saveDraft(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionId);
        setLastSavedTime(new Date());
      } else {
        // New wireframe, create the first version
        const newWireframeData = await createWireframeAndVersion(projectId, { components, canvasSize }, wireframeName);
        if (newWireframeData.wireframe && newWireframeData.version) {
          navigate(`/projects/${projectId}/editor/${newWireframeData.wireframe.id}`);
          // Set new state based on API response
          setWireframeInfo(newWireframeData.wireframe);
          setCurrentVersionId(newWireframeData.version.id);
          setWireframeName(newWireframeData.wireframe.name);
          setLastSavedTime(new Date());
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
    if (!wireframeId) return;
    try {
      setIsSaving(true);
      await publishVersion(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionId);
    } catch (error) {
      console.error('Error publishing version:', error);
    } finally {
      setIsSaving(false);
      setVersionRefreshTrigger(prev => prev + 1);
    }
  };

  const handleNewVersion = async () => {
    if (!wireframeId) return;
    try {
      setIsSaving(true);
      await createNewVersion(projectId, wireframeId, { components, canvasSize }, wireframeName, currentVersionId);
    } catch (error) {
      console.error('Error creating new version:', error);
    } finally {
      setIsSaving(false);
      setVersionRefreshTrigger(prev => prev + 1);
    }
  };

  const handleVersionSelect = (id) => {
    setCurrentVersionId(id);
  };

  // Step 1: Expose Control Over the Right Sidebar
  const handleRequestOpenRightSidebar = useCallback(() => {
    setIsRightSidebarCollapsed(false);
  }, []);

  const handleBackToDashboard = useCallback(() => navigate('/'), [navigate]);
  const handleStartEditingName = useCallback(() => setIsEditingName(true), []);
  const handleNameChange = useCallback((newName) => setWireframeName(newName), []);
  const handleFinishEditingName = useCallback(async () => {
    setIsEditingName(false);
    if (wireframeInfo && wireframeName !== wireframeInfo.name) {
      try {
        setIsSavingName(true);
        await updateWireframeName(projectId, wireframeId, wireframeName);
        setWireframeInfo(prev => ({ ...prev, name: wireframeName }));
      } catch (error) {
        console.error('Failed to save wireframe name:', error);
      } finally {
        setIsSavingName(false);
      }
    }
  }, [projectId, wireframeId, wireframeInfo, wireframeName]);

  // Editor comments (no /client-api/)
  const refreshComments = useCallback(async () => {
    if (!projectId || !wireframeId) return;
    try {
      const res = await editorCommentsApi.getCommentsForWireframe(projectId, wireframeId);
      setComments(res.data);
    } catch (e) {
      console.warn('Failed to fetch editor comments', e);
    }
  }, [projectId, wireframeId]);
  useEffect(() => { refreshComments(); }, [refreshComments]);

  // TODO: Re-enable and fix autosave functionality.
  // This function is still needed, but its usage is commented out below.
  /* const handleAutosave = useCallback(() => {
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
    }
    autosaveTimerRef.current = setTimeout(() => {
      handleSaveDraft();
    }, 3000);
  }, [handleSaveDraft]);

  // Use a subscribe to the store's state changes
  useEffect(() => {
    // TODO: Re-enable and fix autosave functionality.
    // The current autosave logic is flawed because it triggers a save on every
    // state change, which can lead to excessive API calls. It should be
    // debounced and triggered by a more specific action, like a user finishing
    // a drag or a series of text inputs.
    // const unsubscribe = useWireframeStore.subscribe(
    //     (state, prevState) => {
    //         const componentsChanged = JSON.stringify(state.components) !== JSON.stringify(prevState.components);
    //         const canvasSizeChanged = JSON.stringify(state.canvasSize) !== JSON.stringify(prevState.canvasSize);
    //
    //         if ((componentsChanged || canvasSizeChanged) && !state.isSaving) {
    //             handleAutosave();
    //         }
    //     }
    // );

    // return () => unsubscribe();
  }, []);
*/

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
              hasWireframeId={!!wireframeId}
              isSavingName={isSavingName} // Pass new state to TopBar
              lastSavedTime={lastSavedTime}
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
              <Canvas onRequestOpenRightSidebar={handleRequestOpenRightSidebar} updateComponent={updateComponent} />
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

        {/* Floating comments button */}
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
          <button
            onClick={() => setIsCommentsOpen(prev => !prev)}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-colors"
            title="Comments"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0h-2v2h2V9z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Comments Panel overlay */}
        {isCommentsOpen && (
          <div className="fixed top-20 right-6 z-[60] max-h-[80vh] w-[35vw] min-w-[360px] resize-x overflow-auto">
            <CommentsPanel
              comments={comments}
              onRefresh={refreshComments}
              api={{
                postComment: (pid, wid, body) => editorCommentsApi.postCommentOnWireframe(pid, wid, body),
                postReply: (pid, wid, body) => editorCommentsApi.postReplyOnWireframe(pid, wid, body),
                resolveComment: (pid, wid, cid) => editorCommentsApi.resolveWireframeComment(pid, wid, cid),
              }}
              projectId={projectId}
              wireframeId={wireframeId}
              canvasRef={editorCanvasRef}
              canvasSize={canvasSize}
              scrollContainerRef={mainContainerRef}
              isOpen={true}
              onClose={() => setIsCommentsOpen(false)}
              roleLabelFallback="User"
              allowNewComment={true}
            />
          </div>
        )}
      </>
  );
};

export default EditorPage;