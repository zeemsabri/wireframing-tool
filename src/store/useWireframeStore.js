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
    const initialState = {
      components: data.components || [],
      selectedIds: [],
      canvasSize: data.canvasSize || { width: 1920, height: 1080 },
    };

    set({
      ...initialState,
      history: [initialState],
      historyIndex: 0,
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
      const newComponents = [...state.components, componentWithZIndex];

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const newHistoryEntry = {
        components: newComponents,
        selectedIds: state.selectedIds,
        canvasSize: state.canvasSize
      };

      return {
        components: newComponents,
        history: [...newHistory, newHistoryEntry],
        historyIndex: state.historyIndex + 1
      };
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

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const newHistoryEntry = {
        components: updatedComponents,
        selectedIds: state.selectedIds,
        canvasSize: state.canvasSize
      };

      return {
        components: updatedComponents,
        history: [...newHistory, newHistoryEntry],
        historyIndex: state.historyIndex + 1
      };
    });
  },
  /**
   * Remove a component by ID.
   * @param {string} id - The ID of the component to remove
   */
  removeComponent: (id) => {
    set(state => {
      const newComponents = state.components.filter(c => c.id !== id);
      const newSelectedIds = state.selectedIds.filter(sid => sid !== id);

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const newHistoryEntry = {
        components: newComponents,
        selectedIds: newSelectedIds,
        canvasSize: state.canvasSize
      };

      return {
        components: newComponents,
        selectedIds: newSelectedIds,
        history: [...newHistory, newHistoryEntry],
        historyIndex: state.historyIndex + 1
      };
    });
  },

  /**
   * Change the z-index of a component to bring it to the front.
   * @param {string} id - The ID of the component to bring to front
   */
  bringToFront: (id) => {
    // First save current state to history
    get()._saveToHistory();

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
    // First save current state to history
    get()._saveToHistory();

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
    // First save current state to history
    get()._saveToHistory();

    set({ selectedIds: ids });
  },

  /**
   * Clear the current selection.
   */
  clearSelection: () => {
    // First save current state to history
    get()._saveToHistory();

    set({ selectedIds: [] });
  },

  /**
   * Update the canvas size.
   * @param {Object} size - The new canvas size
   */
  updateCanvasSize: (size) => {
    set(state => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const newHistoryEntry = {
        components: state.components,
        selectedIds: state.selectedIds,
        canvasSize: size
      };

      return {
        canvasSize: size,
        history: [...newHistory, newHistoryEntry],
        historyIndex: state.historyIndex + 1
      };
    });
  },

  /**
   * Undo the last action
   */
  undo: () => {
    const { history, historyIndex } = get();

    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1];
      // Create new arrays to ensure reference changes trigger re-renders
      const newComponents = JSON.parse(JSON.stringify(prevState.components));
      const newSelectedIds = [...prevState.selectedIds];
      const newCanvasSize = { ...prevState.canvasSize };

      set({
        components: newComponents,
        selectedIds: newSelectedIds,
        canvasSize: newCanvasSize,
        historyIndex: historyIndex - 1
      });
    }
  },

  /**
   * Redo the previously undone action
   */
  redo: () => {
    const { history, historyIndex } = get();

    if (history.length > 0 && historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      // Create new arrays to ensure reference changes trigger re-renders
      const newComponents = JSON.parse(JSON.stringify(nextState.components));
      const newSelectedIds = [...nextState.selectedIds];
      const newCanvasSize = { ...nextState.canvasSize };

      set({
        components: newComponents,
        selectedIds: newSelectedIds,
        canvasSize: newCanvasSize,
        historyIndex: historyIndex + 1
      });
    }
  },

  // 1. Create the Duplication Logic in the State Store
  /**
   * Duplicates one or more components by ID
   * @param {string[]} ids - The IDs of the components to duplicate
   */
  duplicateComponents: (ids) => {
    set(state => {
      const componentsToDuplicate = state.components.filter(c => ids.includes(c.id));
      const newComponents = [...state.components];
      const duplicatedIds = [];
      let maxZIndex = state.components.reduce((max, c) => Math.max(max, c.position?.z || 0), 0);

      componentsToDuplicate.forEach(comp => {
        const newId = uuidv4();
        maxZIndex += 1;
        const duplicatedComponent = {
          ...comp,
          id: newId,
          position: {
            ...comp.position,
            x: comp.position.x + 20,
            y: comp.position.y + 20,
            z: maxZIndex,
          },
        };
        newComponents.push(duplicatedComponent);
        duplicatedIds.push(newId);
      });

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const newHistoryEntry = {
        components: newComponents,
        selectedIds: duplicatedIds,
        canvasSize: state.canvasSize
      };

      return {
        components: newComponents,
        selectedIds: duplicatedIds,
        history: [...newHistory, newHistoryEntry],
        historyIndex: state.historyIndex + 1
      };
    });
  },

  /**
   * Clear the entire state, resetting components, selection, and history
   */
  clearState: () => {
    set({
      components: [],
      selectedIds: [],
      canvasSize: { width: 1920, height: 1080 },
      history: [],
      historyIndex: -1
    });
  },

  /**
   * Save current state to history
   * @private
   */
  _saveToHistory: () => {
    const currentState = get();
    const newHistory = currentState.history.slice(0, currentState.historyIndex + 1);
    const newHistoryEntry = {
      components: [...currentState.components],
      selectedIds: [...currentState.selectedIds],
      canvasSize: { ...currentState.canvasSize }
    };

    set({
      history: [...newHistory, newHistoryEntry],
      historyIndex: newHistory.length
    });
  },
}));

export default useWireframeStore;
