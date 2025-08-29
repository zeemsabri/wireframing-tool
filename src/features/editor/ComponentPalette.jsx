import React, { useState, useMemo } from 'react';
// Corrected import path for the renamed file
import { COMPONENT_DEFS } from './componentDefinitions.jsx';
import { PlusCircleIcon } from '@heroicons/react/24/outline';

const ComponentPalette = ({ onAddComponent }) => {
  // 1. Introduce State for the Search Query
  const [searchTerm, setSearchTerm] = useState('');

  // Group and filter components based on the search term
  const filteredAndCategorizedComponents = useMemo(() => {
    // Start with the full list of components
    const allComponents = Object.entries(COMPONENT_DEFS).map(([type, def]) => ({ type, ...def }));

    // Filter components based on the search term
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const filteredComponents = allComponents.filter(comp =>
        comp.name.toLowerCase().includes(lowerCaseSearchTerm)
    );

    // Group the filtered components by category
    return filteredComponents.reduce((acc, comp) => {
      const category = comp.category || 'Misc';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(comp);
      return acc;
    }, {});
  }, [searchTerm]);

  return (
      <div className="p-4 space-y-4 overflow-y-auto h-full">
        <div className="px-2">
          <button
              // This button is for future use in case you want to add an upload feature again
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-500"
          >
            <PlusCircleIcon className="w-5 h-5" />
            Add Component (Disabled)
          </button>
        </div>

        {/* 2. Add a Search Input to the UI */}
        <div className="px-2">
          <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm text-slate-900 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* 4. Update the Component List Rendering */}
        {Object.keys(filteredAndCategorizedComponents).length > 0 ? (
            Object.entries(filteredAndCategorizedComponents).map(([category, components]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-slate-500 mb-2 px-2">
                    {category}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {components.map(({ type, name, icon: IconComponent }) => (
                        <button
                            key={type}
                            onClick={() => onAddComponent(type)}
                            className="flex flex-col items-center justify-center p-2 rounded-lg text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition-colors duration-150 text-center"
                            title={`Add ${name}`}
                        >
                          <div className="w-8 h-8 flex items-center justify-center">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <span className="text-xs mt-1">{name}</span>
                        </button>
                    ))}
                  </div>
                </div>
            ))
        ) : (
            <div className="p-4 text-center text-slate-500">
              No components found.
            </div>
        )}
      </div>
  );
};

export default ComponentPalette;
