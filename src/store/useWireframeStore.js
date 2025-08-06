import { create } from 'zustand';

/**
 * Wireframe editor state store using zustand
 * This replaces the useReducer and localStorage from the prototype
 */
const useWireframeStore = create((set, get) => ({
  // State
  components: [],
  selectedIds: [],
  canvasSize: { width: 1920, height: 1080 },
  history: [],
  historyIndex: -1,
  currentVersion: null,
  
  // Actions
  
  /**
   * Update the state with new values
   * @param {Object} updates - The state updates to apply
   * @param {boolean} isTransient - Whether this update should be added to history
   */
  updateState: (updates, isTransient = false) => {
    const state = get();
    
    // Create the new state by merging updates
    const newState = {
      ...state,
      ...updates,
    };
    
    if (isTransient) {
      // For transient updates (like dragging), just update the current state
      set(newState);
    } else {
      // For permanent updates, add to history
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newState);
      
      set({
        ...newState,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      });
    }
  },
  
  /**
   * Undo the last action
   */
  undo: () => {
    const { historyIndex, history } = get();
    
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const previousState = history[newIndex];
      
      set({
        ...previousState,
        historyIndex: newIndex,
        history,
      });
    }
  },
  
  /**
   * Redo the last undone action
   */
  redo: () => {
    const { historyIndex, history } = get();
    
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const nextState = history[newIndex];
      
      set({
        ...nextState,
        historyIndex: newIndex,
        history,
      });
    }
  },
  
  /**
   * Load initial data from the API
   * @param {Object} data - The wireframe data from the API
   */
  loadInitialData: (data) => {
    // Initialize with data from the API
    const initialState = {
      components: data.components || [],
      selectedIds: [],
      canvasSize: data.canvasSize || { width: 1920, height: 1080 },
      currentVersion: data.version || null,
    };
    
    // Initialize history with the initial state
    set({
      ...initialState,
      history: [initialState],
      historyIndex: 0,
    });
  },
  
  /**
   * Add a new component to the canvas
   * @param {Object} component - The component to add
   */
  addComponent: (component) => {
    const { components } = get();
    
    set((state) => ({
      ...state,
      components: [...components, component],
      selectedIds: [component.id],
    }));
  },
  
  /**
   * Update a component by ID
   * @param {string} id - The ID of the component to update
   * @param {Object} updates - The updates to apply to the component
   * @param {boolean} isTransient - Whether this update should be added to history
   */
  updateComponent: (id, updates, isTransient = false) => {
    const { components } = get();
    
    const updatedComponents = components.map(c => 
      c.id === id ? { ...c, ...updates } : c
    );
    
    get().updateState({ components: updatedComponents }, isTransient);
  },
  
  /**
   * Delete components by IDs
   * @param {Array} ids - The IDs of the components to delete
   */
  deleteComponents: (ids) => {
    const { components, selectedIds } = get();
    
    const updatedComponents = components.filter(c => !ids.includes(c.id));
    const updatedSelectedIds = selectedIds.filter(id => !ids.includes(id));
    
    get().updateState({
      components: updatedComponents,
      selectedIds: updatedSelectedIds,
    });
  },
  
  /**
   * Select components by IDs
   * @param {Array} ids - The IDs of the components to select
   * @param {boolean} addToSelection - Whether to add to the current selection
   */
  selectComponents: (ids, addToSelection = false) => {
    const { selectedIds } = get();
    
    const newSelectedIds = addToSelection
      ? [...new Set([...selectedIds, ...ids])]
      : ids;
    
    set((state) => ({
      ...state,
      selectedIds: newSelectedIds,
    }));
  },
  
  /**
   * Clear the current selection
   */
  clearSelection: () => {
    set((state) => ({
      ...state,
      selectedIds: [],
    }));
  },
  
  /**
   * Update the canvas size
   * @param {Object} size - The new canvas size
   */
  updateCanvasSize: (size) => {
    get().updateState({ canvasSize: size });
  },
}));

export default useWireframeStore;