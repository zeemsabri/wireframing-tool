import React from 'react';
import { ICONS } from './icons'; // Updated import path

/**
 * TopBar component for the wireframe editor
 * Contains actions like undo, redo, save, publish, etc.
 * * @param {Object} props - Component props
 * @param {Function} props.onSaveDraft - Callback for saving draft
 * @param {Function} props.onPublish - Callback for publishing
 * @param {Function} props.onNewVersion - Callback for creating new version
 * @param {Function} props.onBackToDashboard - Callback for navigating back to dashboard
 * @param {Object} props.wireframeInfo - Information about the current wireframe
 * @param {boolean} props.isSaving - Whether a save operation is in progress
 * @param {string} props.wireframeName - Current name of the wireframe
 * @param {boolean} props.isEditingName - Whether the name is being edited
 * @param {Function} props.onNameChange - Callback for name changes
 * @param {Function} props.onStartEditingName - Callback to start editing name
 * @param {Function} props.onFinishEditingName - Callback to finish editing name
 * @param {boolean} props.hasWireframeId - Whether the current wireframe has been saved (has an ID)
 * @param {boolean} props.isSavingName - Whether the wireframe name is being saved
 * @param {Date} props.lastSavedTime - The timestamp of the last successful save
 */
const TopBar = ({
                    onSaveDraft,
                    onPublish,
                    onUnpublish,
                    onNewVersion,
                    onBackToDashboard,
                    wireframeInfo,
                    isSaving = false,
                    wireframeName = '',
                    isEditingName = false,
                    onNameChange,
                    onStartEditingName,
                    onFinishEditingName,
                    hasWireframeId,
                    isSavingName = false,
                    lastSavedTime = null
                }) => {
    // Get state and actions from the store, with safe fallbacks

    const formatTime = (date) => {
        if (!date) return '';
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    return (
        <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shadow-sm flex-shrink-0">
            {/* Left section - Title and back button */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onBackToDashboard}
                    className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-md"
                    title="Back to Dashboard"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                </button>

                {isEditingName ? (
                    <div className="flex items-center">
                        <input
                            type="text"
                            value={wireframeName}
                            onChange={(e) => onNameChange(e.target.value)}
                            onBlur={onFinishEditingName}
                            onKeyDown={(e) => e.key === 'Enter' && onFinishEditingName()}
                            className="text-lg font-bold text-slate-800 border-b border-blue-500 focus:outline-none px-1"
                            autoFocus
                            maxLength={255}
                            disabled={isSavingName}
                        />
                        {isSavingName && (
                            <div className="ml-2 flex items-center">
                                <svg className="animate-spin h-4 w-4 text-slate-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center">
                        <h1 className="text-lg font-bold text-slate-800">
                            {wireframeName || wireframeInfo?.name || 'Wireframe Editor'}
                        </h1>
                        <button
                            onClick={onStartEditingName}
                            className="ml-2 p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md"
                            title="Edit Name"
                            disabled={isSavingName}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </button>
                    </div>
                )}

                {wireframeInfo?.version && (
                    <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
            {wireframeInfo.version.status === 'draft' ? 'Draft' : `v${wireframeInfo.version.number}`}
          </span>
                )}
            </div>

            {/* Center section - Undo/Redo */}
            {/*<div className="flex items-center gap-2">*/}
            {/* <button*/}
            {/* disabled={!canUndo}*/}
            {/* onClick={undo}*/}
            {/* className="px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"*/}
            {/* >*/}
            {/* Undo*/}
            {/* </button>*/}
            {/* <button*/}
            {/* disabled={!canRedo}*/}
            {/* onClick={redo}*/}
            {/* className="px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"*/}
            {/* >*/}
            {/* Redo*/}
            {/* </button>*/}
            {/*</div>*/}

            {/* Right section - Save/Publish actions */}
            <div className="flex items-center gap-2">
                <button
                    onClick={onSaveDraft}
                    disabled={isSaving}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSaving ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                        </>
                    ) : (
                        <>
                            Save Draft
                        </>
                    )}
                </button>
                {lastSavedTime && !isSaving && (
                    <span className="text-xs text-slate-500">
                        Saved at {formatTime(lastSavedTime)}
                    </span>
                )}
                {wireframeInfo?.published ? (
                    <button
                        onClick={onUnpublish}
                        disabled={isSaving || !hasWireframeId}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-white bg-amber-600 border border-amber-600 rounded-md shadow-sm hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Unpublish this wireframe"
                    >
                        Unpublish
                    </button>
                ) : (
                    <PublishWithConfirm onConfirm={onPublish} disabled={isSaving || !hasWireframeId} />
                )}

                <button
                    onClick={onNewVersion}
                    disabled={isSaving || !hasWireframeId}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    New Version
                </button>
            </div>
        </div>
    );
};

const PublishWithConfirm = ({ onConfirm, disabled }) => {
    const [open, setOpen] = React.useState(false);
    return (
        <>
            <button
                onClick={() => setOpen(true)}
                disabled={disabled}
                className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-white bg-blue-600 border border-blue-600 rounded-md shadow-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Publish
            </button>
            {open && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)}></div>
                    <div className="relative bg-white rounded-lg shadow-xl border border-slate-200 w-full max-w-md p-6">
                        <h3 className="text-lg font-semibold text-slate-800">Publish wireframe?</h3>
                        <p className="mt-2 text-sm text-slate-600">Publishing will make the current version available to clients via the shared link.</p>
                        <div className="mt-5 flex justify-end gap-2">
                            <button onClick={() => setOpen(false)} className="px-3 py-1.5 text-sm text-slate-700 bg-slate-200 rounded hover:bg-slate-300">Cancel</button>
                            <button onClick={async () => { setOpen(false); await onConfirm?.(); }} className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded hover:bg-blue-700">Publish</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default TopBar;
