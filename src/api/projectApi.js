import api from './axiosConfig';

/**
 * Get all projects for the authenticated user
 * @returns {Promise} - Response from the API with projects data
 */
export const getProjects = async () => {
  return api.get('/projects/with-wireframes');
};

/**
 * Get all wireframes for a specific project
 * @param {number} projectId - The ID of the project
 * @returns {Promise} - Response from the API with wireframes data
 */
export const getWireframesForProject = async (projectId) => {
  return api.get(`/projects/${projectId}/wireframes`);
};

/**
 * Create a new wireframe for a project
 * @param {number} projectId - The ID of the project
 * @param {Object} wireframeData - The wireframe data
 * @param {string} wireframeData.name - The name of the wireframe
 * @returns {Promise} - Response from the API with the created wireframe
 */
export const createWireframe = async (projectId, wireframeData) => {
  return api.post(`/projects/${projectId}/wireframes`, wireframeData);
};

/**
 * Delete a wireframe from a project
 * @param {number} projectId
 * @param {number} wireframeId
 */
export const deleteWireframe = async (projectId, wireframeId) => {
  return api.delete(`/projects/${projectId}/wireframes/${wireframeId}`);
};