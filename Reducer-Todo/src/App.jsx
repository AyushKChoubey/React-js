
import './App.css';
import React, { useReducer } from 'react';

const initial = { todos: [], text: '', editingId: null };

function reducer(state, action) {
  switch (action.type) {
    case 'change':
      return { ...state, text: action.text };
    case 'submit': {
      const name = state.text.trim();
      if (!name) return state;
      if (state.editingId != null) {
        return {
          todos: state.todos.map(t => t.id === state.editingId ? { ...t, name } : t),
          text: '',
          editingId: null,
        };
      }
      return { todos: [...state.todos, { id: Date.now(), name, complete: false }], text: '', editingId: null };
    }
    case 'toggle':
      return { ...state, todos: state.todos.map(t => t.id === action.id ? { ...t, complete: !t.complete } : t) };
    case 'delete':
      return { ...state, todos: state.todos.filter(t => t.id !== action.id) };
    case 'edit': {
      const t = state.todos.find(x => x.id === action.id);
      return { ...state, editingId: action.id, text: t ? t.name : '' };
    }
    case 'cancel':
      return { ...state, editingId: null, text: '' };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initial);
  const { todos, text, editingId } = state;

  return (
    <div className="app">
      <h1>Simple Todos</h1>

      <form onSubmit={e => { e.preventDefault(); dispatch({ type: 'submit' }); }} className="todo-form">
        <input className="todo-input" value={text} onChange={e => dispatch({ type: 'change', text: e.target.value })} placeholder="Add a todo..." />
        <button className="todo-add-btn" type="submit">{editingId ? 'Save' : 'Add'}</button>
        {editingId && <button type="button" className="todo-delete" onClick={() => dispatch({ type: 'cancel' })}>Cancel</button>}
      </form>

      <ul className="todo-list">
        {todos.length === 0 && <p className="empty">No todos yet — add one above.</p>}
        {todos.map(t => (
          <li key={t.id} className="todo-item">
            <label className="todo-label">
              <input type="checkbox" checked={t.complete} onChange={() => dispatch({ type: 'toggle', id: t.id })} />
              <span className={`todo-text ${t.complete ? 'completed' : ''}`}>{t.name}</span>
            </label>
            <div>
              <button className="todo-delete" onClick={() => dispatch({ type: 'edit', id: t.id })}>Edit</button>
              <button className="todo-delete" onClick={() => dispatch({ type: 'delete', id: t.id })} style={{ marginLeft: '0.5rem' }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}