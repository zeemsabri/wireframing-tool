import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

// API
import { getVersionData, saveDraft, publishVersion, createNewVersion } from '../api/editorApi';

// Store
import useWireframeStore from '../store/useWireframeStore';

// Components
import TopBar from '../features/editor/TopBar';
import ComponentPalette from '../features/editor/ComponentPalette';
import Canvas from '../features/editor/Canvas';
import PropertiesPanel from '../features/editor/PropertiesPanel';
import VersionsSidebar from '../features/editor/VersionsSidebar';
import { COMPONENT_DEFS } from '../features/editor/componentDefinitions';

/**
 * Main editor page component
 * Combines all editor components and handles API interactions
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

  // Refs
  const mainContainerRef = useRef(null);

  // Store actions
  const loadInitialData = useWireframeStore(state => state.loadInitialData);
  const addComponent = useWireframeStore(state => state.addComponent);
  const components = useWireframeStore(state => state.components);
  const canvasSize = useWireframeStore(state => state.canvasSize);

  // Check URL for wireframe data passed from dashboard
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const wireframeData = searchParams.get('wireframeData');
    
    if (wireframeData && projectId && wireframeId) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(wireframeData));
        console.log('Found wireframe data in URL:', parsedData);
        
        // Handle different response formats
        const wireframe = parsedData.wireframe || parsedData;
        const version = parsedData.version || null;
        
        if (wireframe) {
          console.log('Processing wireframe data:', wireframe, 'version:', version);
          
          // Set wireframe info
          setWireframeInfo({
            id: wireframe.id,
            projectId: wireframe.project_id,
            name: wireframe.name,
            version: version
          });
          
          // Set wireframe name
          setWireframeName(wireframe.name);
          
          // Set current version ID if available
          if (version) {
            setCurrentVersionId(version.id);
          }
          
          // Create default version if needed
          const versionToUse = version || {
            wireframe_id: wireframe.id,
            version_number: 1,
            data: {
              canvasSize: { width: 1280, height: 720 },
              components: []
            },
            status: "draft"
          };
          
          console.log('Loading initial data with:', {
            components: versionToUse?.data?.components || [],
            canvasSize: versionToUse?.data?.canvasSize || { width: 1280, height: 720 },
            version: versionToUse
          });
          
          // Load data into store
          loadInitialData({
            components: versionToUse?.data?.components || [],
            canvasSize: versionToUse?.data?.canvasSize || { width: 1280, height: 720 },
            version: versionToUse
          });
          
          setIsLoading(false);
          
          // Clean up URL
          const url = new URL(window.location.href);
          url.searchParams.delete('wireframeData');
          window.history.replaceState({}, '', url);
          
          return; // Skip the normal load
        }
      } catch (err) {
        console.error('Error parsing wireframe data from URL:', err);
      }
    }
  }, [projectId, wireframeId, loadInitialData]);

  // Load wireframe data
  const loadWireframeData = useCallback(async (versionId = 'latest') => {
    if (!wireframeId) {
      console.log('No wireframeId available yet, skipping data load');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      console.log(`Loading wireframe data for wireframeId: ${wireframeId}, projectId: ${projectId}`);
      const response = await getVersionData(projectId, wireframeId, versionId);

      // Extract wireframe and version data from the response
      const { wireframe, version } = response;
      
      if (!wireframe || !version) {
        throw new Error('Invalid response format: missing wireframe or version data');
      }

      // Set wireframe info
      setWireframeInfo({
        id: wireframe.id,
        projectId: wireframe.project_id,
        name: wireframe.name,
        version: version
      });
      
      // Set wireframe name
      setWireframeName(wireframe.name);

      // Set current version ID
      if (versionId !== 'latest') {
        setCurrentVersionId(versionId);
      } else if (version) {
        setCurrentVersionId(version.id);
      }

      // Load data into store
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

  // Load data on mount or when wireframeId/projectId changes
  useEffect(() => {
    if (projectId && wireframeId) {
      console.log(`Initial load or parameters changed - projectId: ${projectId}, wireframeId: ${wireframeId}`);
      loadWireframeData();
    }
  }, [loadWireframeData, projectId, wireframeId]);

  // Handle adding a component
  const handleAddComponent = useCallback((type) => {
    const def = COMPONENT_DEFS[type];
    if (!def || !mainContainerRef.current) return;

    // Calculate center position
    const { width, height } = mainContainerRef.current.getBoundingClientRect();
    const GRID_SIZE = 20;

    const newPosition = {
      x: Math.round((mainContainerRef.current.scrollLeft + width / 2) / GRID_SIZE) * GRID_SIZE,
      y: Math.round((mainContainerRef.current.scrollTop + height / 2) / GRID_SIZE) * GRID_SIZE
    };

    // Create new component
    const newComponent = {
      id: uuidv4(),
      type,
      position: newPosition,
      ...def.default
    };

    // Add to store
    addComponent(newComponent);
  }, [addComponent]);

  // Handle saving draft
  const handleSaveDraft = async () => {
    if (!wireframeId) return;

    try {
      setIsSaving(true);

      // Prepare data
      const data = {
        components,
        canvasSize
      };

      // Save draft with name and current version ID
      const response = await saveDraft(projectId, wireframeId, data, wireframeName, currentVersionId);
      
      // Extract version data from the response
      const { version } = response.data;
      
      if (!version) {
        throw new Error('Invalid response format: missing version data');
      }

      // Update wireframe info
      setWireframeInfo(prev => ({
        ...prev,
        name: wireframeName,
        version: version
      }));

      // Update current version ID
      setCurrentVersionId(version.id);
      
      // Trigger versions sidebar refresh
      setVersionRefreshTrigger(prev => prev + 1);

      // Show success message
      console.log('Draft saved successfully');
    } catch (err) {
      console.error('Error saving draft:', err);
      setError('Failed to save draft. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle publishing
  const handlePublish = async () => {
    if (!wireframeId) return;

    try {
      setIsSaving(true);

      // Prepare data
      const data = {
        components,
        canvasSize
      };

      // Publish version with name and current version ID
      const response = await publishVersion(projectId, wireframeId, data, wireframeName, currentVersionId);
      
      // Extract version data from the response
      const { version } = response.data;
      
      if (!version) {
        throw new Error('Invalid response format: missing version data');
      }

      // Update wireframe info
      setWireframeInfo(prev => ({
        ...prev,
        name: wireframeName,
        version: version
      }));

      // Update current version ID
      setCurrentVersionId(version.id);
      
      // Trigger versions sidebar refresh
      setVersionRefreshTrigger(prev => prev + 1);

      // Show success message
      console.log('Version published successfully');
    } catch (err) {
      console.error('Error publishing version:', err);
      setError('Failed to publish version. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle creating new version
  const handleNewVersion = async () => {
    if (!wireframeId) return;

    try {
      setIsSaving(true);

      // Prepare data
      const data = {
        components,
        canvasSize
      };

      // Create new version with name and current version ID
      const response = await createNewVersion(projectId, wireframeId, data, wireframeName, currentVersionId);
      
      // Extract version data from the response
      const { version } = response.data;
      
      if (!version) {
        throw new Error('Invalid response format: missing version data');
      }

      // Update wireframe info
      setWireframeInfo(prev => ({
        ...prev,
        name: wireframeName,
        version: version
      }));

      // Update current version ID
      setCurrentVersionId(version.id);
      
      // Trigger versions sidebar refresh
      setVersionRefreshTrigger(prev => prev + 1);

      // Show success message
      console.log('New version created successfully');
    } catch (err) {
      console.error('Error creating new version:', err);
      setError('Failed to create new version. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle version selection
  const handleVersionSelect = (versionId) => {
    loadWireframeData(versionId);
  };

  // Handle navigation back to dashboard
  // eslint-disable-next-line no-unused-vars
  const handleBackToDashboard = useCallback(() => {
    navigate('/');
  }, [navigate]);
  
  // Handle wireframe name editing
  const handleStartEditingName = useCallback(() => {
    setIsEditingName(true);
  }, []);
  
  const handleNameChange = useCallback((newName) => {
    setWireframeName(newName);
  }, []);
  
  const handleFinishEditingName = useCallback(() => {
    setIsEditingName(false);
    
    // Update wireframe info with new name
    if (wireframeInfo && wireframeName !== wireframeInfo.name) {
      setWireframeInfo(prev => ({
        ...prev,
        name: wireframeName
      }));
      
      // We'll save the name change when the user explicitly saves
      // This avoids circular dependency with handleSaveDraft
    }
  }, [wireframeInfo, wireframeName]);

  // Loading state
  if (isLoading && !wireframeInfo) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-slate-600">Loading wireframe data...</p>
        {wireframeId && <p className="text-sm text-slate-500">Wireframe ID: {wireframeId}</p>}
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Top Bar */}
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

      {/* Main Content */}
      <div className="flex flex-grow min-h-0">
        {/* Left Sidebar - Component Palette */}
        <aside className={`relative bg-white border-r border-slate-200 flex-shrink-0 transition-all duration-300 ease-in-out ${isLeftSidebarCollapsed ? 'w-14' : 'w-60'}`}>
          <button
            onClick={() => setIsLeftSidebarCollapsed(!isLeftSidebarCollapsed)}
            className="absolute top-1/2 -right-4 z-10 w-8 h-8 flex items-center justify-center bg-white border border-slate-300 rounded-full shadow-md hover:bg-slate-100 transition-colors -translate-y-1/2"
          >
            {isLeftSidebarCollapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            )}
          </button>

          <div className={`transition-opacity duration-200 overflow-y-auto h-full ${isLeftSidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            {!isLeftSidebarCollapsed && (
              <ComponentPalette onAddComponent={handleAddComponent} />
            )}
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main ref={mainContainerRef} className="flex-grow bg-slate-100 overflow-auto">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4">
              <p className="text-sm font-medium text-red-700 mb-1">Error loading wireframe:</p>
              <p className="text-sm text-red-700">{error}</p>
              {wireframeId && (
                <div className="mt-2 text-xs text-red-600">
                  <p>Debug info:</p>
                  <p>Project ID: {projectId}</p>
                  <p>Wireframe ID: {wireframeId}</p>
                </div>
              )}
              <button 
                onClick={() => loadWireframeData()} 
                className="mt-3 px-3 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-800 rounded"
              >
                Try Again
              </button>
            </div>
          )}

          <Canvas />
        </main>

        {/* Right Sidebar - Properties and Versions */}
        <aside className={`relative bg-white border-l border-slate-200 flex-shrink-0 transition-all duration-300 ease-in-out ${isRightSidebarCollapsed ? 'w-14' : 'w-72'}`}>
          <button
            onClick={() => setIsRightSidebarCollapsed(!isRightSidebarCollapsed)}
            className="absolute top-1/2 -left-4 z-10 w-8 h-8 flex items-center justify-center bg-white border border-slate-300 rounded-full shadow-md hover:bg-slate-100 transition-colors -translate-y-1/2"
          >
            {isRightSidebarCollapsed ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            )}
          </button>

          <div className={`transition-opacity duration-200 overflow-y-auto h-full ${isRightSidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            {!isRightSidebarCollapsed && (
              <div className="divide-y divide-slate-200">
                <PropertiesPanel />

                {wireframeId && (
                  <VersionsSidebar
                    projectId={projectId}
                    wireframeId={wireframeId}
                    onVersionSelect={handleVersionSelect}
                    currentVersionId={currentVersionId}
                    refreshTrigger={versionRefreshTrigger}
                  />
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EditorPage;