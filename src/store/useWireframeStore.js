import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

/**
 * Wireframe editor state store using zustand
 */
const useWireframeStore = create((set, get) => ({
  // State
  components: [],
  selectedIds: [],
  canvasSize: { width: 1920, height: 1080 },
  history: [],
  historyIndex: -1,

  // Actions

  /**
   * Load initial data from the API or local state
   * @param {Object} data - The wireframe data
   */
  loadInitialData: (data) => {
    set({
      components: data.components || [],
      selectedIds: [],
      canvasSize: data.canvasSize || { width: 1920, height: 1080 },
    });
  },

  /**
   * Add a new component to the canvas. It is assigned a new z-index.
   * @param {Object} newComponent - The component to add
   */
  addComponent: (newComponent) => {
    set(state => {
      const maxZIndex = state.components.reduce((max, c) => Math.max(max, c.position?.z || 0), 0);
      const componentWithZIndex = { ...newComponent, position: { ...newComponent.position, z: maxZIndex + 1 } };
      return { components: [...state.components, componentWithZIndex] };
    });
  },

  /**
   * Update a component by ID.
   * @param {string} id - The ID of the component to update
   * @param {Object} updates - The updates to apply
   */
  updateComponent: (id, updates) => {
    set(state => {
      const updatedComponents = state.components.map(c => {
        if (c.id === id) {
          return {
            ...c,
            ...updates,
            position: { ...c.position, ...updates.position },
            size: { ...c.size, ...updates.size }
          };
        }
        return c;
      });
      return { components: updatedComponents };
    });
  },

  /**
   * Remove a component by ID.
   * @param {string} id - The ID of the component to remove
   */
  removeComponent: (id) => {
    set(state => ({
      components: state.components.filter(c => c.id !== id),
      selectedIds: state.selectedIds.filter(sid => sid !== id)
    }));
  },

  /**
   * Change the z-index of a component to bring it to the front.
   * @param {string} id - The ID of the component to bring to front
   */
  bringToFront: (id) => {
    set(state => {
      const componentToMove = state.components.find(c => c.id === id);
      if (!componentToMove) return state;

      const maxZIndex = state.components.reduce((max, c) => Math.max(max, c.position?.z || 0), 0);
      const updatedComponent = { ...componentToMove, position: { ...componentToMove.position, z: maxZIndex + 1 } };

      const otherComponents = state.components.filter(c => c.id !== id);
      const newComponents = [...otherComponents, updatedComponent];

      return { components: newComponents };
    });
  },

  /**
   * Change the z-index of a component to send it to the back.
   * @param {string} id - The ID of the component to send to back
   */
  sendToBack: (id) => {
    set(state => {
      const componentToMove = state.components.find(c => c.id === id);
      if (!componentToMove) return state;

      const minZIndex = state.components.reduce((min, c) => Math.min(min, c.position?.z || 0), 0);
      const updatedComponent = { ...componentToMove, position: { ...componentToMove.position, z: minZIndex - 1 } };

      const otherComponents = state.components.filter(c => c.id !== id);
      const newComponents = [updatedComponent, ...otherComponents];

      return { components: newComponents };
    });
  },

  /**
   * Select components by IDs.
   * @param {Array} ids - The IDs of the components to select
   */
  selectComponents: (ids) => {
    set({ selectedIds: ids });
  },

  /**
   * Clear the current selection.
   */
  clearSelection: () => {
    set({ selectedIds: [] });
  },

  /**
   * Update the canvas size.
   * @param {Object} size - The new canvas size
   */
  updateCanvasSize: (size) => {
    set({ canvasSize: size });
  },
}));

export default useWireframeStore;
