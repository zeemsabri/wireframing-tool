import React, { useRef, useCallback, useState, useEffect } from 'react';
import WireframeComponent from './WireframeComponent';
import useWireframeStore from '../../store/useWireframeStore';
import { COMPONENT_DEFS } from './componentDefinitions.jsx';

const Canvas = ({ onRequestOpenRightSidebar }) => {
    const canvasRef = useRef(null);
    const interactionRef = useRef({});
    const [marquee, setMarquee] = useState(null);

    const components = useWireframeStore(state => state.components);
    const selectedIds = useWireframeStore(state => state.selectedIds);
    const canvasSize = useWireframeStore(state => state.canvasSize);

    const updateComponent = useWireframeStore(state => state.updateComponent);
    const selectComponents = useWireframeStore(state => state.selectComponents);
    const clearSelection = useWireframeStore(state => state.clearSelection);
    const removeComponent = useWireframeStore(state => state.removeComponent);
    const bringToFront = useWireframeStore(state => state.bringToFront);
    const sendToBack = useWireframeStore(state => state.sendToBack);
    // 3. Implement the Keyboard Shortcut and Connect the UI
    const duplicateComponents = useWireframeStore(state => state.duplicateComponents);

    const GRID_SIZE = 20;

    const getCanvasCoordinates = useCallback((e) => {
        if (!canvasRef.current) return { x: 0, y: 0 };
        const rect = canvasRef.current.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }, []);

    const handleMouseMove = useCallback((e) => {
        const { type, dragStart, marqueeStart } = interactionRef.current;
        if (!type) return;

        if (type === 'drag') {
            const { x, y } = getCanvasCoordinates(e);
            const dx = x - dragStart.x;
            const dy = y - dragStart.y;
            selectedIds.forEach(id => {
                const originalPos = interactionRef.current.originalPositions[id];
                if (originalPos) {
                    updateComponent(id, { position: { x: Math.round((originalPos.x + dx) / GRID_SIZE) * GRID_SIZE, y: Math.round((originalPos.y + dy) / GRID_SIZE) * GRID_SIZE } });
                }
            });
        } else if (type === 'resize') {
            const { id, direction, startPos, initialRect } = interactionRef.current;
            const { x, y } = getCanvasCoordinates(e);
            const dx = x - startPos.x;
            const dy = y - startPos.y;

            let newX = initialRect.x;
            let newY = initialRect.y;
            let newWidth = initialRect.width;
            let newHeight = initialRect.height;

            if (direction.includes('right')) newWidth = initialRect.width + dx;
            if (direction.includes('left')) { newWidth = initialRect.width - dx; newX = initialRect.x + dx; }
            if (direction.includes('bottom')) newHeight = initialRect.height + dy;
            if (direction.includes('top')) { newHeight = initialRect.height - dy; newY = initialRect.y + dy; }

            newWidth = Math.max(GRID_SIZE * 2, newWidth);
            newHeight = Math.max(GRID_SIZE * 2, newHeight);

            updateComponent(id, { position: { x: newX, y: newY }, size: { width: newWidth, height: newHeight } });
        } else if (type === 'marquee') {
            const { x, y } = getCanvasCoordinates(e);
            setMarquee({ x: Math.min(x, marqueeStart.x), y: Math.min(y, marqueeStart.y), width: Math.abs(x - marqueeStart.x), height: Math.abs(y - marqueeStart.y) });
        }
    }, [selectedIds, updateComponent, getCanvasCoordinates]);

    const handleMouseUp = useCallback((e) => {
        const { type, marqueeStart } = interactionRef.current;
        if (type === 'marquee') {
            const { x, y } = getCanvasCoordinates(e);
            const marqueeRect = { x: Math.min(x, marqueeStart.x), y: Math.min(y, marqueeStart.y), width: Math.abs(x - marqueeStart.x), height: Math.abs(y - marqueeStart.y) };
            const currentComponents = useWireframeStore.getState().components;
            const selected = currentComponents.filter(c => {
                const compRect = { ...c.position, width: c.size.width, height: c.size.height };
                return compRect.x < marqueeRect.x + marqueeRect.width && compRect.x + compRect.width > marqueeRect.x && compRect.y < marqueeRect.y + marqueeRect.height && compRect.y + compRect.height > marqueeRect.y;
            }).map(c => c.id);
            selectComponents(selected);
            setMarquee(null);
        }
        if (type === 'drag' || type === 'resize') {
            const finalComponents = useWireframeStore.getState().components;
            const finalSelectedIds = useWireframeStore.getState().selectedIds;
            finalSelectedIds.forEach(id => {
                const component = finalComponents.find(c => c.id === id);
                if (component) {
                    updateComponent(id, { position: component.position, size: component.size });
                }
            });
        }
        interactionRef.current = {};
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    }, [selectComponents, updateComponent, handleMouseMove, getCanvasCoordinates]);

    const handleCanvasMouseDown = useCallback((e) => {
        if (e.button !== 0) return;
        interactionRef.current = { type: 'marquee', marqueeStart: getCanvasCoordinates(e) };
        clearSelection();
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }, [clearSelection, handleMouseMove, handleMouseUp, getCanvasCoordinates]);

    const handleComponentMouseDown = useCallback((e, id) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        const currentSelectedIds = useWireframeStore.getState().selectedIds;
        const newSelectedIds = e.shiftKey ? (currentSelectedIds.includes(id) ? currentSelectedIds.filter(sid => sid !== id) : [...currentSelectedIds, id]) : (currentSelectedIds.includes(id) ? currentSelectedIds : [id]);
        selectComponents(newSelectedIds);
        const currentComponents = useWireframeStore.getState().components;
        interactionRef.current = { type: 'drag', dragStart: getCanvasCoordinates(e), originalPositions: currentComponents.reduce((acc, c) => ({ ...acc, [c.id]: c.position }), {}) };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }, [selectComponents, handleMouseMove, handleMouseUp, getCanvasCoordinates]);

    const handleResizeStart = useCallback((e, id, direction) => {
        e.stopPropagation();
        const component = useWireframeStore.getState().components.find(c => c.id === id);
        if (!component) return;
        interactionRef.current = { type: 'resize', id, direction, startPos: getCanvasCoordinates(e), initialRect: { ...component.position, ...component.size } };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }, [handleMouseMove, handleMouseUp, getCanvasCoordinates]);

    const handleComponentDoubleClick = useCallback((id) => {
        selectComponents([id]);
        onRequestOpenRightSidebar();
    }, [selectComponents, onRequestOpenRightSidebar]);

    // Handle key presses for deleting and duplicating components
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Check if the user is typing in an input field and if so, do nothing.
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            if (e.key === 'Delete' || e.key === 'Backspace') {
                if (selectedIds.length > 0) {
                    // Prevent the default backspace behavior of navigating back in the browser history
                    if (e.key === 'Backspace') {
                        e.preventDefault();
                    }
                    removeComponent(selectedIds);
                    clearSelection();
                }
            }
            // Add Ctrl+D / Cmd+D for duplication
            if (e.key === 'd' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                if (selectedIds.length > 0) {
                    duplicateComponents(selectedIds);
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedIds, removeComponent, clearSelection, duplicateComponents]);

    const sortedComponents = [...components].sort((a, b) => (a.position.z || 0) - (b.position.z || 0));

    return (
        <div
            ref={canvasRef}
            className="relative grid-background canvas-container"
            style={{ width: canvasSize.width, height: canvasSize.height, zIndex: 1 }} // Added a base z-index to ensure components are on top of it
            onMouseDown={handleCanvasMouseDown}
            tabIndex={0}
        >
            {sortedComponents.map(component => {
                const componentDef = COMPONENT_DEFS[component.type];
                if (!componentDef) return null;
                return (
                    <WireframeComponent
                        key={component.id}
                        data={component}
                        isSelected={selectedIds.includes(component.id)}
                        onMouseDown={handleComponentMouseDown}
                        onResizeStart={handleResizeStart}
                        onDelete={() => removeComponent(component.id)}
                        onBringToFront={() => bringToFront(component.id)}
                        onSendToBack={() => sendToBack(component.id)}
                        onDuplicate={() => duplicateComponents([component.id])}
                        onDoubleClick={handleComponentDoubleClick}
                    >
                        {React.createElement(componentDef.component, component)}
                    </WireframeComponent>
                );
            })}
            {marquee && (
                <div
                    className="absolute border border-blue-500 bg-blue-500 bg-opacity-20 pointer-events-none"
                    style={{
                        left: marquee.x,
                        top: marquee.y,
                        width: marquee.width,
                        height: marquee.height
                    }}
                />
            )}
        </div>
    );
};

export default Canvas;
