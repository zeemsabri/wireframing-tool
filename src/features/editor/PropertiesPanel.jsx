import React, { useMemo } from 'react';
import { COMPONENT_DEFS } from './componentDefinitions';
import useWireframeStore from '../../store/useWireframeStore';

/**
 * Input field for property editing
 */
const PropertyInput = ({ label, value, onChange, readOnly = false }) => {
  const isNumber = typeof value === 'number' && !readOnly;
  
  // Format display value
  const displayValue = useMemo(() => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
  }, [value]);
  
  // Handle input change
  const handleChange = (e) => {
    const stringValue = e.target.value;
    if (isNumber) {
      const num = parseFloat(stringValue);
      onChange(isNaN(num) ? 0 : num);
    } else {
      onChange(stringValue);
    }
  };
  
  // Common props for input/textarea
  const commonProps = {
    value: displayValue,
    onChange: handleChange,
    readOnly,
    className: "w-full px-2 py-1.5 bg-slate-200 border border-transparent rounded-md text-sm text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all font-mono text-xs"
  };
  
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 capitalize mb-1">
        {label}
      </label>
      
      {isNumber ? (
        <input {...commonProps} type="number" />
      ) : (
        <textarea
          {...commonProps}
          rows={Math.max(2, displayValue.split('\n').length)}
          className={`${commonProps.className} resize-y leading-relaxed`}
        />
      )}
    </div>
  );
};

/**
 * Properties panel for editing component properties
 */
const PropertiesPanel = () => {
  // Get state from the store
  const components = useWireframeStore(state => state.components);
  const selectedIds = useWireframeStore(state => state.selectedIds);
  const canvasSize = useWireframeStore(state => state.canvasSize);
  
  // Get actions from the store
  const updateComponent = useWireframeStore(state => state.updateComponent);
  const updateCanvasSize = useWireframeStore(state => state.updateCanvasSize);
  
  // Get selected components
  const selectedComponents = components.filter(c => selectedIds.includes(c.id));
  
  // If no components are selected, show canvas properties
  if (selectedIds.length === 0) {
    return (
      <div className="p-4">
        <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">Canvas</h3>
        <div className="space-y-3">
          <PropertyInput
            label="Width"
            value={canvasSize.width}
            onChange={v => updateCanvasSize({ ...canvasSize, width: v })}
          />
          <PropertyInput
            label="Height"
            value={canvasSize.height}
            onChange={v => updateCanvasSize({ ...canvasSize, height: v })}
          />
        </div>
      </div>
    );
  }
  
  // If multiple components are selected, show count
  if (selectedIds.length > 1) {
    return (
      <div className="p-4">
        <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">
          {selectedIds.length} items selected
        </h3>
      </div>
    );
  }
  
  // Single component selected - show its properties
  const component = selectedComponents[0];
  const componentDef = COMPONENT_DEFS[component.type];
  
  if (!componentDef) return null;
  
  // Handle content property change
  const handleContentChange = (key, value) => {
    updateComponent(component.id, {
      content: { ...component.content, [key]: value }
    });
  };
  
  // Handle size property change
  const handleSizeChange = (key, value) => {
    updateComponent(component.id, {
      size: { ...component.size, [key]: value }
    });
  };
  
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">
        Properties: {componentDef.name}
      </h3>
      
      <div className="space-y-4">
        {/* Content properties */}
        <div>
          <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Content</h4>
          <div className="space-y-3">
            {Object.entries(component.content).map(([key, value]) => (
              <PropertyInput
                key={key}
                label={key}
                value={value}
                onChange={v => handleContentChange(key, v)}
              />
            ))}
          </div>
        </div>
        
        {/* Layout properties */}
        <div>
          <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Layout</h4>
          <div className="grid grid-cols-2 gap-3">
            <PropertyInput
              label="Width"
              value={component.size.width}
              onChange={v => handleSizeChange('width', v)}
            />
            <PropertyInput
              label="Height"
              value={component.size.height}
              onChange={v => handleSizeChange('height', v)}
            />
            <PropertyInput
              label="X"
              value={component.position.x}
              readOnly
            />
            <PropertyInput
              label="Y"
              value={component.position.y}
              readOnly
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;