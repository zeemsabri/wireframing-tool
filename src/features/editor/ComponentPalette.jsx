import React, { useMemo } from 'react';
import { COMPONENT_DEFS } from './componentDefinitions';

/**
 * Component palette for selecting components to add to the canvas
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onAddComponent - Callback when a component is selected
 */
const ComponentPalette = ({ onAddComponent }) => {
  // Group components by category
  const categorizedComponents = useMemo(() => {
    return Object.entries(COMPONENT_DEFS).reduce((acc, [type, def]) => {
      const category = def.category || 'Misc';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ type, ...def });
      return acc;
    }, {});
  }, []);

  return (
    <div className="p-4 space-y-4 overflow-y-auto h-full">
      {Object.entries(categorizedComponents).map(([category, components]) => (
        <div key={category}>
          <h3 className="text-sm font-semibold text-slate-500 mb-2 px-2">
            {category}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {components.map(({ type, name, icon }) => (
              <button
                key={type}
                onClick={() => onAddComponent(type)}
                className="flex flex-col items-center justify-center p-2 rounded-lg text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition-colors duration-150 text-center"
                title={`Add ${name}`}
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  {icon}
                </div>
                <span className="text-xs mt-1">{name}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComponentPalette;