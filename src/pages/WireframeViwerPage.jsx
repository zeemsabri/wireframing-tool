import { useState, useEffect, useRef } from 'react';
import {useParams, useNavigate, redirect} from 'react-router-dom';
import { getClientWireframeById, getCommentsForWireframe, postCommentOnWireframe, postWireframeFeedback, resolveWireframeComment } from '../api/clientApi';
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
            <div className="w-full h-full">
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

    // Feedback state for click-to-comment (hooks must be before any early returns)
    const canvasRef = useRef(null);
    const canvasScrollRef = useRef(null);
    const [feedbackDraft, setFeedbackDraft] = useState(null); // {x, y, rect}
    const [feedbackText, setFeedbackText] = useState('');
    const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
    const [isCommentingMode, setIsCommentingMode] = useState(false);

    // Sidebar comment interactions
    const [replyDrafts, setReplyDrafts] = useState({}); // { [commentId]: string }
    const [openReplyFor, setOpenReplyFor] = useState(null); // which parent comment is open for reply
    const [submittingReplyFor, setSubmittingReplyFor] = useState(null);
    const [resolvingFor, setResolvingFor] = useState(null);

    // Precompute components and sorted order (safe even while loading)
    const components = Array.isArray(wireframeData?.components) ? wireframeData.components : [];
    const sortedComponents = components.slice().sort((a, b) => (a.position?.z || 0) - (b.position?.z || 0));

    useEffect(() => {
        const fetchData = async () => {
            const authToken = localStorage.getItem('client_auth_token');
            const projectId = localStorage.getItem('client_project_id');
            if (!authToken || !projectId) {
                setError('Missing authorization. Please use your shared link to access the wireframe.');
                navigate('/client/dashboard');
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

    const findTargetComponentId = (x, y) => {
        // Find the top-most component that contains the point
        const reversed = sortedComponents.slice().sort((a, b) => (b.position?.z || 0) - (a.position?.z || 0));
        const hit = reversed.find(c =>
            x >= c.position.x && x <= c.position.x + c.size.width &&
            y >= c.position.y && y <= c.position.y + c.size.height
        );
        return hit?.id || null;
    };

    const handleCanvasClick = async (e) => {
        if (!isCommentingMode) return;

        if (e.target.closest('.feedback-bubble') || e.target.closest('.feedback-pin')) {
            return;
        }

        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setFeedbackDraft({ x: Math.round(x), y: Math.round(y), rect });
        setFeedbackText('');
    };

    const submitFeedback = async () => {
        if (!feedbackDraft || isSubmittingFeedback) return;
        const projectId = localStorage.getItem('client_project_id');
        const canvasWidth = wireframeData?.canvasSize?.width || 1200;
        const canvasHeight = wireframeData?.canvasSize?.height || 2500;
        const targetComponentId = findTargetComponentId(feedbackDraft.x, feedbackDraft.y);

        setIsSubmittingFeedback(true);

        const payload = {
            text: feedbackText || '',
            context: {
                x: feedbackDraft.x,
                y: feedbackDraft.y,
                canvasWidth,
                canvasHeight,
                targetComponentId,
            },

        };

        try {
            await postWireframeFeedback(projectId, wireframeId, payload);
            setFeedbackDraft(null);
            setFeedbackText('');
            // Refresh comments in background so next open is latest
            try {
                const refreshed = await getCommentsForWireframe(projectId, wireframeId);
                setComments(refreshed.data);
            } catch (e) {
                console.warn('Failed to refresh comments after feedback', e);
            }
        } catch (err) {
            console.error('Failed to send feedback', err);
            setError('Failed to send feedback. Please try again.');
        } finally {
            setIsSubmittingFeedback(false);
            // Do not auto-open the sidebar after submitting per requirement
            setIsCommentingMode(false); // Exit commenting mode
        }
    };

    const cancelFeedback = () => {
        setFeedbackDraft(null);
        setFeedbackText('');
        setIsCommentingMode(false);
    };

    const toggleCommentingMode = () => {
        // If we're already in commenting mode and a draft is open, cancel it before toggling off.
        if (isCommentingMode && feedbackDraft) {
            cancelFeedback();
        }
        setIsCommentingMode(prev => !prev);
    };

    // Comment sidebar actions
    const submitReply = async (parentId) => {
        const body = (replyDrafts[parentId] || '').trim();
        if (!body) return;
        try {
            setSubmittingReplyFor(parentId);
            const projectId = localStorage.getItem('client_project_id');
            await postCommentOnWireframe(projectId, wireframeId, { parent_id: parentId, content: body, text: body });
            // refresh comments
            const refreshed = await getCommentsForWireframe(projectId, wireframeId);
            setComments(refreshed.data);
            setReplyDrafts(prev => ({ ...prev, [parentId]: '' }));
                        setOpenReplyFor(null);
        } catch (e) {
            console.error('Failed to post reply', e);
            setError('Failed to post reply. Please try again.');
        } finally {
            setSubmittingReplyFor(null);
        }
    };

    const resolveComment = async (parentId) => {
        try {
            setResolvingFor(parentId);
            const projectId = localStorage.getItem('client_project_id');
            await resolveWireframeComment(projectId, wireframeId, parentId);
            const refreshed = await getCommentsForWireframe(projectId, wireframeId);
            setComments(refreshed.data);
        } catch (e) {
            console.error('Failed to mark resolved', e);
            setError('Failed to mark comment as resolved.');
        } finally {
            setResolvingFor(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 font-sans p-8 flex flex-col lg:flex-row gap-8 overflow-hidden">
            <div className="flex-1 min-w-0 min-h-[600px] flex flex-col">
                <div className="flex items-center justify-between w-full mb-6">
                    <button onClick={handleBackToDashboard} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"></path>
                        </svg>
                        Back to Dashboard
                    </button>
                </div>
                <div
                    ref={canvasScrollRef}
                    className="flex-1 min-h-0 bg-white rounded-xl shadow-lg border border-slate-200 overflow-auto"
                >
                    <div
                        className="relative"
                        style={{
                            width: `${(wireframeData?.canvasSize?.width || 1200)}px`,
                            height: `${(wireframeData?.canvasSize?.height || 2500)}px`
                        }}
                    >
                        <div
                            ref={canvasRef}
                            className={`wireframe-canvas relative grid-background ${isCommentingMode ? 'cursor-crosshair' : 'cursor-default'}`}
                            style={{ width: '100%', height: '100%' }}
                            onClick={handleCanvasClick}
                            aria-label="Wireframe canvas"
                            role="application"
                        >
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

                            {feedbackDraft && (
                                <>
                                    {/* Blue dot / Pin */}
                                    <div
                                        className="absolute z-[9999] w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow feedback-pin"
                                        style={{ left: feedbackDraft.x, top: feedbackDraft.y, transform: 'translate(-50%, -50%)' }}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    {/* Bubble */}
                                    <div
                                        className="absolute z-[9999] mt-2 w-64 bg-white border border-slate-200 rounded-lg shadow-lg p-3 feedback-bubble"
                                        style={{ left: feedbackDraft.x, top: feedbackDraft.y + 10, transform: 'translateX(-50%)' }}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <textarea
                                            autoFocus
                                            className="w-full h-24 p-3 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Add feedback about this spot..."
                                            value={feedbackText}
                                            onChange={(e) => setFeedbackText(e.target.value)}
                                        />
                                        <div className="mt-2 flex items-center justify-end gap-2">
                                            <button onClick={cancelFeedback} className="px-3 py-1 text-sm text-slate-600 hover:text-slate-800">Cancel</button>
                                            <button
                                                onClick={submitFeedback}
                                                disabled={isSubmittingFeedback || !feedbackText.trim()}
                                                className="px-3 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isSubmittingFeedback ? 'Sending...' : 'Send'}
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {isCommentsOpen && (
                <div className="w-full lg:w-96 flex-shrink-0 min-h-0 flex flex-col rounded-xl shadow-lg border border-slate-200 bg-white p-6">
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
                    <div id="comments-panel" className="mt-2 flex flex-1 min-h-0 flex-col">
                        <div className="flex-1 min-h-0 overflow-y-auto pr-2 space-y-4">
                            {comments.length > 0 ? (
                                comments.map((comment) => (
                                    <div key={comment.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-semibold text-slate-800">{comment.creator_name || comment.user_name || "Client"}</p>
                                            <p className="text-xs text-slate-500 pr-10">{new Date(comment.created_at).toLocaleString()}</p>
                                            {comment.status !== 'resolved_comment' && (
                                                <button
                                                    type="button"
                                                    onClick={() => resolveComment(comment.id)}
                                                    disabled={resolvingFor === comment.id}
                                                    className="absolute top-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                                                    aria-label="Mark resolved"
                                                    title="Mark resolved"
                                                >
                                                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 10.435a1 1 0 111.414-1.414l3.01 3.01 6.657-6.657a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                        {comment.content || comment.text ? (
                                            <p className="mt-1 text-sm text-slate-700">{comment.content || comment.text}</p>
                                        ) : null}
                                        {comment.context ? (
                                            <button
                                                type="button"
                                                className="mt-2 inline-flex items-center text-xs text-blue-600 hover:text-blue-700"
                                                onClick={() => {
                                                    try {
                                                        const { x, y, canvasWidth, canvasHeight } = comment.context;
                                                        const cw = wireframeData?.canvasSize?.width || canvasWidth;
                                                        const ch = wireframeData?.canvasSize?.height || canvasHeight;
                                                        const targetX = (x / canvasWidth) * cw;
                                                        const targetY = (y / canvasHeight) * ch;
                                                        if (canvasRef.current) {
                                                            if (canvasScrollRef.current) {
                                                                const nextLeft = Math.max(0, targetX - canvasScrollRef.current.clientWidth / 2);
                                                                const nextTop = Math.max(0, targetY - canvasScrollRef.current.clientHeight / 2);
                                                                canvasScrollRef.current.scrollTo({ left: nextLeft, top: nextTop, behavior: 'smooth' });
                                                            }
                                                            // flash a temporary marker
                                                            const marker = document.createElement('div');
                                                            marker.style.position = 'absolute';
                                                            marker.style.left = `${targetX}px`;
                                                            marker.style.top = `${targetY}px`;
                                                            marker.style.width = '10px';
                                                            marker.style.height = '10px';
                                                            marker.style.borderRadius = '9999px';
                                                            marker.style.background = '#2563eb';
                                                            marker.style.transform = 'translate(-50%, -50%)';
                                                            marker.style.zIndex = '10000';
                                                            marker.style.boxShadow = '0 0 0 6px rgba(37,99,235,0.3)';
                                                            canvasRef.current.appendChild(marker);
                                                            setTimeout(() => {
                                                                marker.remove();
                                                            }, 1200);
                                                        }
                                                    } catch (e) {
                                                        console.warn('Failed to scroll to comment context', e);
                                                    }
                                                }}
                                            >
                                                View on canvas
                                            </button>
                                        ) : null}

                                        <div className="mt-2 flex items-center gap-2">
                                            {comment.status === 'resolved_comment' && (
                                                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded bg-green-100 text-green-700 border border-green-200">Resolved</span>
                                            )}
                                        </div>

                                        <div className="mt-3">
                                            {openReplyFor === comment.id ? (
                                                <>
                                                    <textarea
                                                        className="w-full h-20 p-2 text-sm border border-slate-300 rounded"
                                                        placeholder="Write a reply..."
                                                        value={replyDrafts[comment.id] || ''}
                                                        onChange={(e) => setReplyDrafts(prev => ({ ...prev, [comment.id]: e.target.value }))}
                                                    />
                                                    <div className="mt-2 flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => submitReply(comment.id)}
                                                            disabled={submittingReplyFor === comment.id || !(replyDrafts[comment.id] || '').trim()}
                                                            className="px-3 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
                                                        >
                                                            {submittingReplyFor === comment.id ? 'Replying...' : 'Reply'}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => { setOpenReplyFor(null); setReplyDrafts(prev => ({ ...prev, [comment.id]: '' })); }}
                                                            className="px-3 py-1 text-xs text-slate-700 bg-slate-200 rounded hover:bg-slate-300"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenReplyFor(comment.id)}
                                                    className="px-3 py-1 text-xs text-blue-700 bg-blue-50 rounded hover:bg-blue-100"
                                                    aria-expanded={openReplyFor === comment.id}
                                                >
                                                    Reply
                                                </button>
                                            )}
                                        </div>

                                        {Array.isArray(comment.replies) && comment.replies.length > 0 && (
                                            <div className="mt-3 pl-3 border-l border-slate-200 space-y-3">
                                                {comment.replies.map((reply) => (
                                                    <div key={reply.id} className="bg-white p-3 rounded border border-slate-200">
                                                        <div className="flex items-center justify-between">
                                                            <p className="text-sm font-semibold text-slate-800">{reply.creator_name || reply.user_name || "Client"}</p>
                                                            <p className="text-xs text-slate-500">{new Date(reply.created_at).toLocaleString()}</p>
                                                        </div>
                                                        {reply.content || reply.text ? (
                                                            <p className="mt-1 text-sm text-slate-700">{reply.content || reply.text}</p>
                                                        ) : null}
                                                        {reply.context ? (
                                                            <button
                                                                type="button"
                                                                className="mt-2 inline-flex items-center text-xs text-blue-600 hover:text-blue-700"
                                                                onClick={() => {
                                                                    try {
                                                                        const { x, y, canvasWidth, canvasHeight } = reply.context;
                                                                        const cw = wireframeData?.canvasSize?.width || canvasWidth;
                                                                        const ch = wireframeData?.canvasSize?.height || canvasHeight;
                                                                        const targetX = (x / canvasWidth) * cw;
                                                                        const targetY = (y / canvasHeight) * ch;
                                                                        if (canvasRef.current) {
                                                                            if (canvasScrollRef.current) {
                                                                                const nextLeft = Math.max(0, targetX - canvasScrollRef.current.clientWidth / 2);
                                                                                const nextTop = Math.max(0, targetY - canvasScrollRef.current.clientHeight / 2);
                                                                                canvasScrollRef.current.scrollTo({ left: nextLeft, top: nextTop, behavior: 'smooth' });
                                                                            }
                                                                            const marker = document.createElement('div');
                                                                            marker.style.position = 'absolute';
                                                                            marker.style.left = `${targetX}px`;
                                                                            marker.style.top = `${targetY}px`;
                                                                            marker.style.width = '10px';
                                                                            marker.style.height = '10px';
                                                                            marker.style.borderRadius = '9999px';
                                                                            marker.style.background = '#2563eb';
                                                                            marker.style.transform = 'translate(-50%, -50%)';
                                                                            marker.style.zIndex = '10000';
                                                                            marker.style.boxShadow = '0 0 0 6px rgba(37,99,235,0.3)';
                                                                            canvasRef.current.appendChild(marker);
                                                                            setTimeout(() => marker.remove(), 1200);
                                                                        }
                                                                    } catch (e) {
                                                                        console.warn('Failed to scroll to reply context', e);
                                                                    }
                                                                }}
                                                            >
                                                                View on canvas
                                                            </button>
                                                        ) : null}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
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
            )}

            <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
                <button
                    onClick={toggleCommentingMode}
                    className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all duration-300 ease-in-out
                        ${isCommentingMode ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`
                    }
                    title={isCommentingMode ? 'Cancel Feedback' : 'Click to Add Feedback'}
                >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                </button>
                <button
                    onClick={async () => {
                        // Refresh comments each time the panel is opened
                        try {
                            const projectId = localStorage.getItem('client_project_id');
                            const refreshed = await getCommentsForWireframe(projectId, wireframeId);
                            setComments(refreshed.data);
                        } catch (e) {
                            console.warn('Failed to refresh comments before opening panel', e);
                        }
                        setIsCommentsOpen(true);
                    }}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-colors"
                    title="Comments"
                >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default WireframeViewerPage;
