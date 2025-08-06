import React from 'react';
import { COMPONENT_DEFS } from './componentDefinitions';

/**
 * Renders a component on the wireframe canvas
 * 
 * @param {Object} props - Component props
 * @param {Object} props.data - The component data
 * @param {boolean} props.isSelected - Whether the component is selected
 * @param {Function} props.onMouseDown - Mouse down handler
 * @param {Function} props.onResizeStart - Resize start handler
 */
const WireframeComponent = ({ data, isSelected, onMouseDown, onResizeStart }) => {
  const componentDef = COMPONENT_DEFS[data.type];
  
  if (!componentDef) {
    return null;
  }
  
  // Resize handle positions
  const resizeHandlePositions = {
    'top-left': 'top-0 left-0 cursor-nwse-resize',
    'top-right': 'top-0 right-0 cursor-nesw-resize',
    'bottom-left': 'bottom-0 left-0 cursor-nesw-resize',
    'bottom-right': 'bottom-0 right-0 cursor-nwse-resize',
  };
  
  return (
    <div
      style={{
        left: data.position.x,
        top: data.position.y,
        width: data.size.width,
        height: data.size.height,
      }}
      className="group absolute"
      onClick={e => e.stopPropagation()}
      onMouseDown={e => onMouseDown(e, data.id)}
      data-component-id={data.id}
    >
      <div 
        className={`relative w-full h-full transition-all duration-100 ${
          isSelected ? 'outline outline-2 outline-blue-500 outline-offset-2 rounded-lg' : ''
        }`}
      >
        {componentDef.render(data)}
      </div>
      
      {/* Resize handles - only shown when selected */}
      {isSelected && Object.entries(resizeHandlePositions).map(([dir, classes]) => (
        <div
          key={dir}
          className={`absolute w-3 h-3 bg-blue-500 border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2 ${classes}`}
          onMouseDown={e => onResizeStart(e, data.id, dir)}
        />
      ))}
    </div>
  );
};

export default WireframeComponent;