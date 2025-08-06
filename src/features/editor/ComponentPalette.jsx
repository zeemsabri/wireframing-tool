import React, { useMemo } from 'react';
import { PlusCircleIcon } from '@heroicons/react/24/outline'; // Using a library for the icon

/**
 * Component palette for selecting components to add to the canvas
 */
const ComponentPalette = ({ components: componentDefs, onAddComponent, onOpenAddComponentModal }) => {
  // Group components by category
  const categorizedComponents = useMemo(() => {
    if (!componentDefs) return {};
    return Object.entries(componentDefs).reduce((acc, [type, def]) => {
      const category = def.category || 'Misc';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ type, ...def });
      return acc;
    }, {});
  }, [componentDefs]);

  return (
      <div className="p-4 space-y-4 overflow-y-auto h-full">
        <div className="px-2">
          <button
              onClick={onOpenAddComponentModal}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-500"
          >
            <PlusCircleIcon className="w-5 h-5" />
            Add Component
          </button>
        </div>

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
                      <div
                          className="w-8 h-8 flex items-center justify-center"
                          dangerouslySetInnerHTML={{ __html: icon }}
                      />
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
