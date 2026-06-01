import React, { useState } from 'react';
import { ICONS } from './icons'; // Updated import path

const DropdownMenu = ({ id, onSendToBack, onBringToFront, onDelete, onDuplicate }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleAction = (action, e) => {
        e.stopPropagation();
        action(id);
        setIsOpen(false);
    };

    // Fix: Stop propagation for the duplicate action to prevent it from bubbling up to the WireframeComponent's onMouseDown handler
    const handleDuplicateAction = (e) => {
        e.stopPropagation();
        onDuplicate(id);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                className="absolute top-0 right-0 -translate-y-full -translate-x-full mt-2 mr-2 bg-white rounded-md shadow-md p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            {isOpen && (
                <div className="absolute top-full right-0 z-50 mt-2 mr-2 w-40 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        <button onClick={(e) => handleAction(onDuplicate, e)} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <div dangerouslySetInnerHTML={{ __html: ICONS.copy }} className="mr-2" />
                            Duplicate
                        </button>
                        <button onClick={(e) => handleAction(onBringToFront, e)} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <div dangerouslySetInnerHTML={{ __html: ICONS.sendToFront }} className="mr-2" />
                            Bring to Front
                        </button>
                        <button onClick={(e) => handleAction(onSendToBack, e)} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <div dangerouslySetInnerHTML={{ __html: ICONS.sendToBack }} className="mr-2" />
                            Send to Back
                        </button>
                        <button onClick={(e) => handleAction(onDelete, e)} className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                            <div dangerouslySetInnerHTML={{ __html: ICONS.trash }} className="mr-2" />
                            Delete
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const WireframeComponent = ({ data, isSelected, onMouseDown, onResizeStart, onDelete, onBringToFront, onSendToBack, onDoubleClick, onDuplicate, children }) => {
    const { position, size } = data;

    return (
        <div
            className={`absolute cursor-move group
                ${isSelected ? 'border-2 border-blue-500' : 'border-2 border-transparent'}
                hover:border-blue-300 transition-all duration-100 ease-in-out`
            }
            style={{
                left: position.x,
                top: position.y,
                width: size.width,
                height: size.height,
                zIndex: position.z,
                backgroundColor: 'rgba(255,255,255,0.01)',
            }}
            onMouseDown={(e) => onMouseDown(e, data.id)}
            onDoubleClick={() => onDoubleClick(data.id)}
        >
            {isSelected && (
                <DropdownMenu
                    id={data.id}
                    onDelete={onDelete}
                    onBringToFront={onBringToFront}
                    onSendToBack={onSendToBack}
                    onDuplicate={onDuplicate}
                />
            )}

            <div className="w-full h-full pointer-events-none">
                {children}
            </div>

            {isSelected &&
                Object.entries({
                    'top-left': 'top-0 left-0 cursor-nwse-resize',
                    'top': 'top-0 left-1/2 -translate-x-1/2 cursor-ns-resize',
                    'top-right': 'top-0 right-0 cursor-nesw-resize',
                    'left': 'top-1/2 -translate-y-1/2 left-0 cursor-ew-resize',
                    'right': 'top-1/2 -translate-y-1/2 right-0 cursor-ew-resize',
                    'bottom-left': 'bottom-0 left-0 cursor-nesw-resize',
                    'bottom': 'bottom-0 left-1/2 -translate-x-1/2 cursor-ns-resize',
                    'bottom-right': 'bottom-0 right-0 cursor-nwse-resize',
                }).map(([dir, classes]) => (
                    <div
                        key={dir}
                        className={`absolute w-3 h-3 bg-blue-600 border border-white rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${classes}`}
                        onMouseDown={(e) => onResizeStart(e, data.id, dir)}
                    />
                ))}
        </div>
    );
};

export default WireframeComponent;
