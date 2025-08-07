import React, { useMemo } from 'react';
import useWireframeStore from '../../store/useWireframeStore';
// Corrected import path for the renamed file
import { COMPONENT_DEFS } from './componentDefinitions.jsx';

const PropertyInput = ({ label, value, onChange, readOnly = false }) => {
    const isNumber = typeof value === 'number' && !readOnly;
    const isTextarea = typeof value === 'string' && (value.includes('\n') || value.length > 50 || label.includes('text') || typeof value === 'object');

    const displayValue = useMemo(() => {
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value, null, 2);
        return String(value);
    }, [value]);

    const handleChange = (e) => {
        const stringValue = e.target.value;
        if (typeof value === 'number') {
            const num = parseFloat(stringValue);
            onChange(isNaN(num) ? 0 : num);
        } else if (typeof value === 'object') {
            try {
                onChange(JSON.parse(stringValue));
            } catch (e) {
                console.error("Invalid JSON input:", e);
            }
        } else {
            onChange(stringValue);
        }
    };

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
            ) : isTextarea || typeof value === 'object' ? (
                <textarea
                    {...commonProps}
                    rows={Math.max(4, displayValue.split('\n').length)}
                    className={`${commonProps.className} resize-y leading-relaxed`}
                />
            ) : (
                <input {...commonProps} type="text" />
            )}
        </div>
    );
};

const PropertiesPanel = () => {
    const components = useWireframeStore(state => state.components);
    const selectedIds = useWireframeStore(state => state.selectedIds);
    const canvasSize = useWireframeStore(state => state.canvasSize);

    const updateComponent = useWireframeStore(state => state.updateComponent);
    const updateCanvasSize = useWireframeStore(state => state.updateCanvasSize);

    const selectedComponents = components.filter(c => selectedIds.includes(c.id));

    if (selectedIds.length === 0) {
        return (
            <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">Canvas</h3>
                <div className="space-y-3">
                    <PropertyInput label="Width" value={canvasSize.width} onChange={v => updateCanvasSize({ ...canvasSize, width: v })} />
                    <PropertyInput label="Height" value={canvasSize.height} onChange={v => updateCanvasSize({ ...canvasSize, height: v })} />
                </div>
            </div>
        );
    }

    if (selectedIds.length > 1) {
        return (
            <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">
                    {selectedIds.length} items selected
                </h3>
            </div>
        );
    }

    const component = selectedComponents[0];
    const componentDef = COMPONENT_DEFS[component.type];

    if (!componentDef) {
        return (
            <div className="p-4 text-sm text-slate-500">
                Properties: No definition found for {component.type}
            </div>
        );
    }

    const handleContentChange = (key, value) => {
        updateComponent(component.id, { content: { ...component.content, [key]: value } });
    };

    const handleSizeChange = (key, value) => {
        updateComponent(component.id, { size: { ...component.size, [key]: value } });
    };

    return (
        <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-500 mb-3 px-2">
                Properties: {componentDef.name}
            </h3>

            <div className="space-y-4">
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

                <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Layout</h4>
                    <div className="grid grid-cols-2 gap-3">
                        <PropertyInput label="Width" value={component.size.width} onChange={v => handleSizeChange('width', v)} />
                        <PropertyInput label="Height" value={component.size.height} onChange={v => handleSizeChange('height', v)} />
                        <PropertyInput label="X" value={component.position.x} readOnly />
                        <PropertyInput label="Y" value={component.position.y} readOnly />
                        <PropertyInput label="Z" value={component.position.z} readOnly />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertiesPanel;
