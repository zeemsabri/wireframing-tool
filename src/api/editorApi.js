// src/api/editorApi.js

import api from './axiosConfig'; // Use the shared axios instance

/**
 * Updates the name of a specific wireframe version.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @param {string} versionId - The ID of the version to update.
 * @param {string} name - The new name for the version.
 * @returns {Promise<Object>} The API response data.
 */
export const updateVersionName = async (projectId, wireframeId, versionId, name) => {
  if (!projectId || !wireframeId || wireframeId === 'undefined' || !versionId) {
    return Promise.reject(new Error("Project ID, valid Wireframe ID, and Version ID are required."));
  }
  try {
    const response = await api.put(`/projects/${projectId}/wireframes/${wireframeId}/versions/${versionId}`, { name });
    return response.data;
  } catch (error) {
    console.error('Error updating version name:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Fetches the data for a specific wireframe version.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @param {string} versionId - The ID of the version to fetch, or 'latest'.
 * @returns {Promise<Object>} The API response data.
 */
export const getVersionData = async (projectId, wireframeId, versionId = 'latest') => {
  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    const response = await api.get(`/projects/${projectId}/wireframes/${wireframeId}`, {
      params: { version: versionId }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching version data:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Fetches the latest wireframe for a project.
 * @param {string} projectId - The ID of the project.
 * @returns {Promise<Object>} The API response data with the latest wireframe.
 */
export const getLatestWireframe = async (projectId) => {
  if (!projectId) {
    return Promise.reject(new Error("Project ID is required."));
  }
  try {
    const response = await api.get(`/projects/${projectId}/wireframes/latest`, {
      params: { projectId: projectId }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching latest wireframe:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Fetches all versions for a given wireframe.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @returns {Promise<Array>} A list of all versions.
 */
export const getWireframeVersions = async (projectId, wireframeId) => {

  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    const response = await api.get(`/projects/${projectId}/wireframes/${wireframeId}/versions`);
    return response.data;
  } catch (error) {
    console.error('Error fetching versions list:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Saves the current state of the wireframe as a draft.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @param {Object} data - The wireframe data ({ components, canvasSize }).
 * @param {string} [name] - Optional name for the wireframe.
 * @param {string} [versionId] - Optional version ID to maintain the current version.
 * @returns {Promise<Object>} The API response data.
 */
export const saveDraft = async (projectId, wireframeId, data, name, versionId) => {
  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    const payload = {
      data: JSON.stringify(data)
    };
    
    if (name) {
      payload.name = name;
    }

    const params = versionId ? { version: versionId } : {};
    
    return await api.put(`/projects/${projectId}/wireframes/${wireframeId}`, payload, { params });
  } catch (error) {
    console.error('Error saving draft:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Publishes the current state of the wireframe.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @param {Object} data - The wireframe data ({ components, canvasSize }).
 * @param {string} [name] - Optional name for the wireframe.
 * @param {string} [versionId] - Optional version ID to maintain the current version.
 * @returns {Promise<Object>} The API response data.
 */
export const publishVersion = async (projectId, wireframeId, data, name, versionId) => {
  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    const payload = {
      data: JSON.stringify(data)
    };
    
    if (name) {
      payload.name = name;
    }
    
    const params = versionId ? { version: versionId } : {};
    
    return await api.post(`/projects/${projectId}/wireframes/${wireframeId}/publish`, payload, { params });

  } catch (error) {
    console.error('Error publishing version:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Creates a new, distinct version of the wireframe.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe.
 * @param {Object} data - The wireframe data ({ components, canvasSize }).
 * @param {string} [name] - Optional name for the wireframe.
 * @param {string} [versionId] - Optional version ID to maintain the current version.
 * @returns {Promise<Object>} The API response data.
 */
export const createNewVersion = async (projectId, wireframeId, data, name, versionId) => {
  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    const payload = {
      data: JSON.stringify(data)
    };
    
    if (name) {
      payload.name = name;
    }
    
    const params = versionId ? { version: versionId } : {};
    
    return await api.post(`/projects/${projectId}/wireframes/${wireframeId}/versions`, payload, { params });

  } catch (error) {
    console.error('Error creating new version:', error.response?.data || error.message);
    throw error;
  }
};
