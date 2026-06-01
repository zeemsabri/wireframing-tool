import clientApi from './clientAxiosConfig';

/**
 * Verify the shared token with backend to obtain an auth_token and project_id.
 * @param {string} token
 * @returns {Promise<{data:{auth_token:string, project_id:number}}>} backend response
 */
export const verifySharedToken = async (token) => {
    return clientApi.post('/client-api/verify', { token });
};

export const requestClientMagicLink = async (email) => {
    const baseUrl = window.location.origin;
    return clientApi.post(`/client-magic-link?url=${baseUrl}/shared?token=`, { email });
};

/**
 * Fetches all wireframes for a single project that the client has access to.
 * @param {number|string} projectId
 */
export const getClientProjectWireframes = async (projectId) => {
    return clientApi.get(`/client-api/project/${projectId}/wireframes`);
};

/**
 * Fetch a single wireframe by project and wireframe id.
 */
export const getClientWireframeById = async (projectId, wireframeId) => {
    return clientApi.get(`/client-api/project/${projectId}/wireframe/${wireframeId}`);
};

/**
 * Fetches comments for a specific wireframe (project-scoped).
 */
export const getCommentsForWireframe = async (projectId, wireframeId) => {
    return clientApi.get(`/client-api/project/${projectId}/wireframe/${wireframeId}/comments`);
};

/**
 * Posts a new comment on a wireframe (project-scoped).
 */
export const postCommentOnWireframe = async (projectId, wireframeId, commentData) => {
    return clientApi.post(`/client-api/project/${projectId}/wireframe/${wireframeId}/comments`, commentData);
};

/**
 * Post feedback when client clicks on the wireframe.
 * Endpoint: /api/client-api/project/{projectId}/wireframe/{wireframeId}/feedback
 */
export const postWireframeFeedback = async (projectId, wireframeId, payload) => {
    // Backend treats feedback as a special kind of comment; send to comments endpoint
    return clientApi.post(`/client-api/project/${projectId}/wireframe/${wireframeId}/comments`, payload);
};

/**
 * Mark a parent comment as resolved.
 * Endpoint: /api/client-api/project/{project}/wireframe/{wireframeId}/comments/{commentId}/resolved_comment
 */
export const resolveWireframeComment = async (projectId, wireframeId, commentId) => {
    return clientApi.post(`/client-api/project/${projectId}/wireframe/${wireframeId}/comments/${commentId}/resolved_comment`);
};
