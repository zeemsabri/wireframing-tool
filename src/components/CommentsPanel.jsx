import React, { useState } from 'react';

/**
 * Reusable CommentsPanel component.
 * Props:
 * - comments: array of parent comments with optional replies
 * - onRefresh: async function to refetch and set comments
 * - api: { postComment(projectId, wireframeId, body), postReply(projectId, wireframeId, body), resolveComment(projectId, wireframeId, commentId) }
 * - projectId, wireframeId
 * - canvasRef: ref to the canvas DOM element
 * - canvasSize: { width, height }
 * - isOpen: bool
 * - onClose: fn
 * - roleLabelFallback: string for unknown creator label
 * - allowNewComment: bool
 */
const CommentsPanel = ({
  comments = [],
  onRefresh,
  api,
  projectId,
  wireframeId,
  canvasRef,
  canvasSize,
  scrollContainerRef,
  isOpen,
  onClose,
  roleLabelFallback = 'User',
  allowNewComment = true,
}) => {
  const [openReplyFor, setOpenReplyFor] = useState(null);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [submittingReplyFor, setSubmittingReplyFor] = useState(null);
  const [resolvingFor, setResolvingFor] = useState(null);
  const [newComment, setNewComment] = useState('');

  const handleViewOnCanvas = (context) => {
    try {
      if (!context || !canvasRef?.current) return;
      const { x, y, canvasWidth, canvasHeight } = context;
      const cw = canvasSize?.width || canvasWidth;
      const ch = canvasSize?.height || canvasHeight;
      const targetX = (x / canvasWidth) * cw;
      const targetY = (y / canvasHeight) * ch;

      // Prefer scrolling the provided container (Editor) if available
      if (scrollContainerRef?.current) {
        const container = scrollContainerRef.current;
        const nextLeft = Math.max(0, targetX - container.clientWidth / 2);
        const nextTop = Math.max(0, targetY - container.clientHeight / 2);
        container.scrollTo({ left: nextLeft, top: nextTop, behavior: 'smooth' });
      } else {
        // Fallback to window scroll (Viewer)
        const rect = canvasRef.current.getBoundingClientRect();
        const absY = window.scrollY + rect.top + targetY;
        window.scrollTo({ top: Math.max(0, absY - window.innerHeight / 2), behavior: 'smooth' });
      }

      // flash a marker at the target location inside the canvas (prefer overlay if present)
      const host = canvasRef.current.querySelector?.('.canvas-overlay') || canvasRef.current;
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
      host.appendChild(marker);
      setTimeout(() => marker.remove(), 1200);
    } catch (e) {
      console.warn('Failed to scroll to context', e);
    }
  };

  const submitReply = async (parentId) => {
    const body = (replyDrafts[parentId] || '').trim();
    if (!body) return;
    try {
      setSubmittingReplyFor(parentId);
      await api.postReply(projectId, wireframeId, { parent_id: parentId, content: body, text: body });
      setReplyDrafts(prev => ({ ...prev, [parentId]: '' }));
      setOpenReplyFor(null);
      await onRefresh?.();
    } catch (e) {
      console.error('Failed to post reply', e);
    } finally {
      setSubmittingReplyFor(null);
    }
  };

  const resolveComment = async (commentId) => {
    try {
      setResolvingFor(commentId);
      await api.resolveComment(projectId, wireframeId, commentId);
      await onRefresh?.();
    } catch (e) {
      console.error('Failed to resolve comment', e);
    } finally {
      setResolvingFor(null);
    }
  };

  const submitNewComment = async (e) => {
    e?.preventDefault?.();
    const body = newComment.trim();
    if (!body) return;
    try {
      await api.postComment(projectId, wireframeId, { text: body, content: body });
      setNewComment('');
      await onRefresh?.();
    } catch (e) {
      console.error('Failed to post comment', e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="w-full flex flex-col rounded-xl shadow-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-800">Comments</h2>
        <button onClick={onClose} className="text-sm font-semibold text-blue-600 hover:text-blue-700">Hide</button>
      </div>
      <div className="mt-2">
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {Array.isArray(comments) && comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800">{comment.creator_name || comment.user_name || roleLabelFallback}</p>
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
                {(comment.content || comment.text) && (
                  <p className="mt-1 text-sm text-slate-700">{comment.content || comment.text}</p>
                )}
                {comment.context && (
                  <button type="button" className="mt-2 inline-flex items-center text-xs text-blue-600 hover:text-blue-700" onClick={() => handleViewOnCanvas(comment.context)}>
                    View on canvas
                  </button>
                )}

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
                        <button type="button" onClick={() => submitReply(comment.id)} disabled={submittingReplyFor === comment.id || !(replyDrafts[comment.id] || '').trim()} className="px-3 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50">
                          {submittingReplyFor === comment.id ? 'Replying...' : 'Reply'}
                        </button>
                        <button type="button" onClick={() => { setOpenReplyFor(null); setReplyDrafts(prev => ({ ...prev, [comment.id]: '' })); }} className="px-3 py-1 text-xs text-slate-700 bg-slate-200 rounded hover:bg-slate-300">
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <button type="button" onClick={() => setOpenReplyFor(comment.id)} className="px-3 py-1 text-xs text-blue-700 bg-blue-50 rounded hover:bg-blue-100" aria-expanded={openReplyFor === comment.id}>
                      Reply
                    </button>
                  )}
                </div>

                {Array.isArray(comment.replies) && comment.replies.length > 0 && (
                  <div className="mt-3 pl-3 border-l border-slate-200 space-y-3">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="bg-white p-3 rounded border border-slate-200">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-slate-800">{reply.creator_name || reply.user_name || roleLabelFallback}</p>
                          <p className="text-xs text-slate-500">{new Date(reply.created_at).toLocaleString()}</p>
                        </div>
                        {(reply.content || reply.text) && (
                          <p className="mt-1 text-sm text-slate-700">{reply.content || reply.text}</p>
                        )}
                        {reply.context && (
                          <button type="button" className="mt-2 inline-flex items-center text-xs text-blue-600 hover:text-blue-700" onClick={() => handleViewOnCanvas(reply.context)}>
                            View on canvas
                          </button>
                        )}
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
        {allowNewComment && (
          <form onSubmit={submitNewComment} className="mt-6 pt-6 border-t border-slate-200">
            <textarea className="w-full h-24 p-3 text-sm text-slate-700 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Add a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
            <button type="submit" disabled={!newComment.trim()} className="mt-3 w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              Post Comment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CommentsPanel;
