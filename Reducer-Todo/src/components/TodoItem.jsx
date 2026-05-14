import React from 'react';
import { ACTIONS } from '../reducer/todoReducer';

export default function TodoItem({ todo, dispatch }) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch({ type: ACTIONS.TOGGLE, payload: { id: todo.id } })}
        />
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>{todo.text}</span>
      </label>
      <div className="todo-actions">
        <button className="todo-delete" onClick={() => dispatch({ type: ACTIONS.DELETE, payload: { id: todo.id } })}>
          Delete
        </button>
      </div>
    </li>
  );
}
