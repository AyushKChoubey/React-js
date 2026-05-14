export const ACTIONS = {
  ADD: 'add',
  TOGGLE: 'toggle',
  DELETE: 'delete',
  EDIT: 'edit',
  SET: 'set',
};

const generateId = () => Date.now().toString() + Math.random().toString(36).slice(2, 7);

export default function todoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD: {
      const text = action.payload?.text?.trim();
      if (!text) return state;
      return [...state, { id: generateId(), text, completed: false }];
    }
    case ACTIONS.TOGGLE:
      return state.map((t) => (t.id === action.payload.id ? { ...t, completed: !t.completed } : t));
    case ACTIONS.DELETE:
      return state.filter((t) => t.id !== action.payload.id);
    case ACTIONS.EDIT:
      return state.map((t) => (t.id === action.payload.id ? { ...t, text: action.payload.text } : t));
    case ACTIONS.SET:
      return action.payload;
    default:
      return state;
  }
}
