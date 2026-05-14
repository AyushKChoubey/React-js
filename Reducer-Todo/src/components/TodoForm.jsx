import React, { useState } from 'react';
import { ACTIONS } from '../reducer/todoReducer';

export default function TodoForm({ dispatch }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: ACTIONS.ADD, payload: { text } });
    setText('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a todo..."
      />
      <button className="todo-add-btn" type="submit">Add</button>
    </form>
  );
}
