// src/api/editorApi.js

import api from './axiosConfig'; // Use the shared axios instance

// --- Component API ---

/**
 * Fetches all available components from the API.
 * @returns {Promise<Object>} A map of components, keyed by their type.
 */
export const getComponents = async () => {
  try {
    const response = await api.get('/components');
    return response.data;
  } catch (error) {
    console.error('Error fetching components:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Uploads a new component definition to the server.
 * @param {Object} componentData - The component data to upload.
 * @returns {Promise<Object>} The API response data.
 */
export const uploadComponent = async (componentData) => {
  try {
    const response = await api.post('/components', componentData);
    return response.data;
  } catch (error) {
    console.error('Error uploading component:', error.response?.data || error.message);
    throw error;
  }
};


// --- Existing Wireframe and Version API functions ---

/**
 * Updates the name of a wireframe.
 * @param {string} projectId - The ID of the project.
 * @param {string} wireframeId - The ID of the wireframe to update.
 * @param {string} name - The new name for the wireframe.
 * @returns {Promise<Object>} The API response data.
 */
export const updateWireframeName = async (projectId, wireframeId, name) => {
  if (!projectId || !wireframeId) {
    return Promise.reject(new Error("Project ID and Wireframe ID are required."));
  }
  try {
    const response = await api.put(`/projects/${projectId}/wireframes/${wireframeId}`, { name });
    return response.data;
  } catch (error) {
    console.error('Error updating wireframe name:', error.response?.data || error.message);
    throw error;
  }
};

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

    return await api.post(`/projects/${projectId}/wireframes/${wireframeId}/published`, payload, { params });

  } catch (error) {
    console.error('Error publishing version:', error.response?.data || error.message);
    throw error;
  }
};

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


export const createWireframeAndVersion = async (projectId, data, name) => {
  if (!projectId) {
    return Promise.reject(new Error("Project ID is required."));
  }
  try {
    const payload = {
      data: JSON.stringify(data)
    };
    if (name) {
      payload.name = name;
    }

    return await api.post(`/projects/${projectId}/wireframes`, payload);
  } catch (error) {
    console.error('Error creating wireframe and version:', error.response?.data || error.message);
    throw error;
  }
};


export const unpublishVersion = async (projectId, wireframeId) => {
  if (!projectId || !wireframeId || wireframeId === 'undefined') {
    return Promise.reject(new Error("Project ID and valid Wireframe ID are required."));
  }
  try {
    return await api.post(`/projects/${projectId}/wireframes/${wireframeId}/draft`);
  } catch (error) {
    console.error('Error unpublishing version:', error.response?.data || error.message);
    throw error;
  }
};
