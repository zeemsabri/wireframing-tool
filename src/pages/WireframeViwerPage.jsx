import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getClientWireframeById, getCommentsForWireframe, postCommentOnWireframe } from '../api/clientApi';
import { COMPONENT_DEFS } from '../features/editor/componentDefinitions';
import React from 'react';

// Simplified WireframeComponent for read-only view
const ReadOnlyWireframeComponent = ({ data, children }) => {
    const { position, size } = data;
    return (
        <div
            className="absolute"
            style={{
                left: position.x,
                top: position.y,
                width: size.width,
                height: size.height,
                zIndex: position.z,
            }}
        >
            <div className="w-full h-full pointer-events-none">
                {children}
            </div>
        </div>
    );
};

const WireframeViewerPage = () => {
    const { wireframeId } = useParams();
    const navigate = useNavigate();
    const [wireframeData, setWireframeData] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isCommentsOpen, setIsCommentsOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const authToken = localStorage.getItem('client_auth_token');
            const projectId = localStorage.getItem('client_project_id');
            if (!authToken || !projectId) {
                setError('Missing authorization. Please use your shared link to access the wireframe.');
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                const wireframeResponse = await getClientWireframeById(projectId, wireframeId);
                const commentsResponse = await getCommentsForWireframe(projectId, wireframeId);
                const payload = wireframeResponse.data || {};
                const normalized = {
                    components: payload?.published_version?.data?.components || [],
                    canvasSize: payload?.published_version?.data?.canvasSize || { width: 1200, height: 2500 },
                };
                setWireframeData(normalized);
                setComments(commentsResponse.data);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Failed to load wireframe or comments. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        if (wireframeId) {
            fetchData();
        } else {
            setError('No wireframe ID provided in the URL.');
            setIsLoading(false);
        }
    }, [wireframeId]);

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const projectId = localStorage.getItem('client_project_id');
            const response = await postCommentOnWireframe(projectId, wireframeId, { text: newComment });
            setComments(prevComments => [...prevComments, response.data.comment]);
            setNewComment('');
        } catch (err) {
            console.error('Error posting comment:', err);
            setError('Failed to post comment. Please try again.');
        }
    };

    const handleBackToDashboard = () => {
        navigate(`/client/dashboard`);
    }

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
                <p className="mt-4 text-slate-500">Loading wireframe and comments...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-md max-w-lg">
                    <p className="text-sm text-red-700">{error}</p>
                    <button onClick={handleBackToDashboard} className="mt-4 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors px-4 py-2">
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    const components = Array.isArray(wireframeData?.components) ? wireframeData.components : [];
    const sortedComponents = components.slice().sort((a, b) => (a.position?.z || 0) - (b.position?.z || 0));

    return (
        <div className="min-h-screen bg-slate-100 font-sans p-8 flex flex-col lg:flex-row gap-8">
            <div className="flex-1 min-h-[600px] flex flex-col items-center">
                <div className="flex items-center justify-between w-full max-w-4xl mb-6">
                    <button onClick={handleBackToDashboard} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
                        </svg>
                        Back to Dashboard
                    </button>
                </div>
                <div
                    className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-auto"
                    style={{
                        width: `${(wireframeData?.canvasSize?.width || 1200)}px`,
                        height: `${(wireframeData?.canvasSize?.height || 2500)}px`
                    }}
                >
                    <div className="wireframe-canvas relative grid-background" style={{ width: `${(wireframeData?.canvasSize?.width || 1200)}px`, height: `${(wireframeData?.canvasSize?.height || 2500)}px` }}>
                        {sortedComponents.map(component => {
                            const componentDef = COMPONENT_DEFS[component.type];
                            if (!componentDef) {
                                return (
                                    <div key={component.id} className="absolute p-4 bg-red-50 text-red-500" style={{
                                        width: `${component.size.width}px`,
                                        height: `${component.size.height}px`,
                                        left: `${component.position.x}px`,
                                        top: `${component.position.y}px`,
                                        zIndex: component.position.z,
                                    }}>
                                        <p className="text-sm text-center">Unknown Component Type: {component.type}</p>
                                    </div>
                                );
                            }
                            const RenderComponent = componentDef.component;
                            return (
                                <ReadOnlyWireframeComponent key={component.id} data={component}>
                                    <RenderComponent content={component.content} size={component.size} />
                                </ReadOnlyWireframeComponent>
                            );
                        })}
                    </div>
                </div>
            </div>

            {isCommentsOpen ? (
                <div className="w-full lg:w-1/3 flex flex-col rounded-xl shadow-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-bold text-slate-800">Comments</h2>
                        <button
                            onClick={() => setIsCommentsOpen(false)}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                            aria-expanded={isCommentsOpen}
                            aria-controls="comments-panel"
                        >
                            Hide
                        </button>
                    </div>
                    <div id="comments-panel" className="mt-2">
                        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                            {comments.length > 0 ? (
                                comments.map((comment, index) => (
                                    <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                        <p className="text-sm font-semibold text-slate-800">{comment.user_name || "Client"}</p>
                                        <p className="text-xs text-slate-500 mb-2">{new Date(comment.created_at).toLocaleString()}</p>
                                        <p className="text-sm text-slate-700">{comment.text}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-slate-500 text-center">No comments yet. Be the first to add one!</p>
                            )}
                        </div>
                        <form onSubmit={handlePostComment} className="mt-6 pt-6 border-t border-slate-200">
                            <textarea
                                className="w-full h-24 p-3 text-sm text-slate-700 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Add a comment..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                            ></textarea>
                            <button
                                type="submit"
                                disabled={!newComment.trim()}
                                className="mt-3 w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Post Comment
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsCommentsOpen(true)}
                    className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                    aria-expanded={isCommentsOpen}
                    aria-controls="comments-panel"
                >
                    Comments
                </button>
            )}
        </div>
    );
};

export default WireframeViewerPage;
