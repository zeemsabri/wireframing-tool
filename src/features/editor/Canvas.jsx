// src/features/editor/Canvas.jsx

import React, { useRef, useCallback, useState } from 'react';
import WireframeComponent from './WireframeComponent';
import useWireframeStore from '../../store/useWireframeStore';

/**
 * Canvas component for the wireframe editor
 * Handles rendering components and interactions like selection, dragging, and resizing
 */
const Canvas = () => {
  const canvasRef = useRef(null);
  const interactionRef = useRef({});
  const [marquee, setMarquee] = useState(null);

  // Get state from the store
  const components = useWireframeStore(state => state.components);
  const selectedIds = useWireframeStore(state => state.selectedIds);
  const canvasSize = useWireframeStore(state => state.canvasSize);

  // Get actions from the store
  const updateComponent = useWireframeStore(state => state.updateComponent);
  const selectComponents = useWireframeStore(state => state.selectComponents);
  const clearSelection = useWireframeStore(state => state.clearSelection);

  // Grid size for snapping
  const GRID_SIZE = 20;

  // Get canvas coordinates from mouse event
  const getCanvasCoordinates = useCallback((e) => {
    if (!canvasRef.current) return { x: 0, y: 0 };

    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  // Handle mouse move during interactions
  const handleMouseMove = useCallback((e) => {
    const { type, dragStart, marqueeStart } = interactionRef.current;
    if (!type) return;

    if (type === 'drag') {
      const { x, y } = getCanvasCoordinates(e);
      const dx = x - dragStart.x;
      const dy = y - dragStart.y;

      // Update positions of all selected components
      selectedIds.forEach(id => {
        const originalPos = interactionRef.current.originalPositions[id];
        if (originalPos) {
          updateComponent(
              id,
              {
                position: {
                  x: Math.round((originalPos.x + dx) / GRID_SIZE) * GRID_SIZE,
                  y: Math.round((originalPos.y + dy) / GRID_SIZE) * GRID_SIZE
                }
              },
              true // isTransient
          );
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

      // Adjust dimensions based on resize direction
      if (direction.includes('right')) newWidth = initialRect.width + dx;
      if (direction.includes('left')) {
        newWidth = initialRect.width - dx;
        newX = initialRect.x + dx;
      }
      if (direction.includes('bottom')) newHeight = initialRect.height + dy;
      if (direction.includes('top')) {
        newHeight = initialRect.height - dy;
        newY = initialRect.y + dy;
      }

      // Enforce minimum size
      newWidth = Math.max(GRID_SIZE * 2, newWidth);
      newHeight = Math.max(GRID_SIZE * 2, newHeight);

      // Update component
      updateComponent(
          id,
          {
            position: { x: newX, y: newY },
            size: { width: newWidth, height: newHeight }
          },
          true // isTransient
      );
    } else if (type === 'marquee') {
      const { x, y } = getCanvasCoordinates(e);
      setMarquee({
        x: Math.min(x, marqueeStart.x),
        y: Math.min(y, marqueeStart.y),
        width: Math.abs(x - marqueeStart.x),
        height: Math.abs(y - marqueeStart.y)
      });
    }
  }, [selectedIds, updateComponent, getCanvasCoordinates]);

  // Handle mouse up to end interactions
  const handleMouseUp = useCallback((e) => {
    const { type, marqueeStart } = interactionRef.current;

    if (type === 'marquee') {
      const { x, y } = getCanvasCoordinates(e);
      const marqueeRect = {
        x: Math.min(x, marqueeStart.x),
        y: Math.min(y, marqueeStart.y),
        width: Math.abs(x - marqueeStart.x),
        height: Math.abs(y - marqueeStart.y)
      };

      // Get the latest components directly from the store to avoid stale state
      const currentComponents = useWireframeStore.getState().components;
      const selected = currentComponents.filter(c => {
        const compRect = {
          ...c.position,
          width: c.size.width,
          height: c.size.height
        };

        return (
            compRect.x < marqueeRect.x + marqueeRect.width &&
            compRect.x + compRect.width > marqueeRect.x &&
            compRect.y < marqueeRect.y + marqueeRect.height &&
            compRect.y + compRect.height > marqueeRect.y
        );
      }).map(c => c.id);

      selectComponents(selected);
      setMarquee(null);
    }

    if (type === 'drag' || type === 'resize') {
      // Get the latest state from the store to commit the final position/size
      const finalComponents = useWireframeStore.getState().components;
      const finalSelectedIds = useWireframeStore.getState().selectedIds;

      finalSelectedIds.forEach(id => {
        const component = finalComponents.find(c => c.id === id);
        if (component) {
          updateComponent(id, {
            position: component.position,
            size: component.size
          }, false); // Not transient - add to history
        }
      });
    }

    // Clean up
    interactionRef.current = {};
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  }, [selectComponents, updateComponent, handleMouseMove, getCanvasCoordinates]);

  // Handle canvas mouse down (start marquee selection)
  const handleCanvasMouseDown = useCallback((e) => {
    // Only handle primary mouse button
    if (e.button !== 0) return;

    // Start marquee selection
    interactionRef.current = {
      type: 'marquee',
      marqueeStart: getCanvasCoordinates(e)
    };

    clearSelection();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [clearSelection, handleMouseMove, handleMouseUp, getCanvasCoordinates]);

  // Handle component mouse down (start drag)
  const handleComponentMouseDown = useCallback((e, id) => {
    // Only handle primary mouse button
    if (e.button !== 0) return;

    e.stopPropagation();

    // Update selection based on shift key
    const currentSelectedIds = useWireframeStore.getState().selectedIds;
    const newSelectedIds = e.shiftKey
        ? currentSelectedIds.includes(id)
            ? currentSelectedIds.filter(sid => sid !== id)
            : [...currentSelectedIds, id]
        : currentSelectedIds.includes(id)
            ? currentSelectedIds
            : [id];

    selectComponents(newSelectedIds);

    // Start drag operation
    const currentComponents = useWireframeStore.getState().components;
    interactionRef.current = {
      type: 'drag',
      dragStart: getCanvasCoordinates(e),
      originalPositions: currentComponents.reduce((acc, c) => ({
        ...acc,
        [c.id]: c.position
      }), {})
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [selectComponents, handleMouseMove, handleMouseUp, getCanvasCoordinates]);

  // Handle resize start
  const handleResizeStart = useCallback((e, id, direction) => {
    e.stopPropagation();

    const component = useWireframeStore.getState().components.find(c => c.id === id);
    if (!component) return;

    // Start resize operation
    interactionRef.current = {
      type: 'resize',
      id,
      direction,
      startPos: getCanvasCoordinates(e),
      initialRect: {
        ...component.position,
        ...component.size
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove, handleMouseUp, getCanvasCoordinates]);

  return (
      <div
          ref={canvasRef}
          className="relative grid-background canvas-container"
          style={{ width: canvasSize.width, height: canvasSize.height }}
          onMouseDown={handleCanvasMouseDown}
      >
        {/* Render all components */}
        {components.map(component => (
            <WireframeComponent
                key={component.id}
                data={component}
                isSelected={selectedIds.includes(component.id)}
                onMouseDown={handleComponentMouseDown}
                onResizeStart={handleResizeStart}
            />
        ))}

        {/* Render marquee selection box */}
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
