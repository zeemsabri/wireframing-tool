import api from './axiosConfig';

export const getCommentsForWireframe = async (projectId, wireframeId) => {
  return api.get(`/projects/${projectId}/wireframes/${wireframeId}/comments`);
};

export const postCommentOnWireframe = async (projectId, wireframeId, body) => {
  return api.post(`/projects/${projectId}/wireframes/${wireframeId}/comments`, body);
};

export const postReplyOnWireframe = async (projectId, wireframeId, body) => {
  return api.post(`/projects/${projectId}/wireframes/${wireframeId}/comments`, body);
};

export const resolveWireframeComment = async (projectId, wireframeId, commentId) => {
  return api.post(`/projects/${projectId}/wireframes/${wireframeId}/comments/${commentId}/resolved_comment`);
};
