// src/features/editor/VersionsSidebar.jsx

import React, { useState, useEffect } from 'react';
import { getWireframeVersions, updateVersionName } from '../../api/editorApi';

/**
 * Sidebar component for managing wireframe versions
 *
 * @param {Object} props - Component props
 * @param {number} props.projectId - ID of the current project
 * @param {number} props.wireframeId - ID of the current wireframe
 * @param {Function} props.onVersionSelect - Callback when a version is selected
 * @param {string} props.currentVersionId - ID of the currently loaded version
 * @param {number} props.refreshTrigger - Value that changes to trigger a refresh of versions
 */
const VersionsSidebar = ({ projectId, wireframeId, onVersionSelect, currentVersionId, refreshTrigger = 0 }) => {
  const [versions, setVersions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingVersionId, setEditingVersionId] = useState(null);
  const [editName, setEditName] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch versions when wireframeId, projectId, or refreshTrigger changes
  useEffect(() => {
    const fetchVersions = async () => {
      if (!wireframeId || !projectId) return;

      try {
        setIsLoading(true);
        setError(null);

        const response = await getWireframeVersions(projectId, wireframeId);
        setVersions(response.versions);
      } catch (err) {
        console.error('Error fetching versions:', err);
        setError('Failed to load versions');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVersions();
  }, [wireframeId, projectId, refreshTrigger]);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';

    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    }).format(date);
  };

  // Start editing a version name
  const handleEditClick = (version, e) => {
    e.stopPropagation(); // Prevent version selection when clicking edit
    setEditingVersionId(version.id);
    setEditName(version.name || (version.status === 'draft' ? 'Draft' : `Version ${version.version_number}`));
  };

  // Cancel editing
  const handleCancelEdit = (e) => {
    e.stopPropagation(); // Prevent version selection when clicking cancel
    setEditingVersionId(null);
    setEditName('');
  };

  // Save the edited name
  const handleSaveEdit = async (version, e) => {
    e.stopPropagation(); // Prevent version selection when clicking save

    if (!editName.trim()) {
      return; // Don't save empty names
    }

    try {
      setIsUpdating(true);
      await updateVersionName(projectId, wireframeId, version.id, editName);

      // Update the version in the local state
      setVersions(versions.map(v =>
          v.id === version.id ? { ...v, name: editName } : v
      ));

      // Exit edit mode
      setEditingVersionId(null);
      setEditName('');
    } catch (err) {
      console.error('Error updating version name:', err);
      setError('Failed to update version name');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
        <div className="p-4 flex justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="p-4 text-red-500 text-sm">
          {error}
        </div>
    );
  }

  if (versions.length === 0) {
    return (
        <div className="p-4 text-slate-500 text-sm text-center">
          No versions found. Save a draft or publish to create a version.
        </div>
    );
  }

  return (
      <div className="p-4">
        <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">Versions</h3>

        <div className="space-y-2">
          {versions.map(version => (
              <div
                  key={version.id}
                  className={`w-full text-left p-2 rounded-md text-sm transition-colors ${
                      currentVersionId === version.id
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                          : 'hover:bg-slate-100 text-slate-700'
                  }`}
              >
                {editingVersionId === version.id ? (
                    // Edit mode
                    <div onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-between mb-2">
                        <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                        />
                      </div>
                      <div className="flex justify-end space-x-2">
                        <button
                            onClick={(e) => handleCancelEdit(e)}
                            className="px-2 py-1 text-xs text-gray-600 hover:text-gray-800"
                            disabled={isUpdating}
                        >
                          Cancel
                        </button>
                        <button
                            onClick={(e) => handleSaveEdit(version, e)}
                            className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                            disabled={isUpdating}
                        >
                          {isUpdating ? 'Saving...' : 'Save'}
                        </button>
                      </div>
                    </div>
                ) : (
                    // View mode
                    <div onClick={() => onVersionSelect(version.id)}>
                      <div className="flex items-center justify-between">
                        <div className="font-medium flex items-center">
                          {version.name || (version.status === 'draft' ? 'Draft' : `Version ${version.version_number}`)}
                          <button
                              onClick={(e) => handleEditClick(version, e)}
                              className="ml-2 text-gray-400 hover:text-gray-600"
                              title="Edit name"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                        </div>
                        <div className={`text-xs px-1.5 py-0.5 rounded-full ${
                            version.status === 'published'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-amber-100 text-amber-800'
                        }`}>
                          {version.status === 'published' ? 'Published' : 'Draft'}
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {formatDate(version.updated_at || version.created_at)}
                      </div>
                    </div>
                )}
              </div>
          ))}
        </div>
      </div>
  );
};

export default VersionsSidebar;
