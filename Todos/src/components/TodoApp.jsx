import { useState, useEffect } from "react";
import "./TodoApp.css";

const TodoApp = () => {
  // Load todos from local storage or start with empty array
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Save todos to local storage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([newTodo, ...todos]); // Add new todo to the top
    setInputValue("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = () => {
    if (!editValue.trim()) return;
    setTodos(
      todos.map((todo) =>
        todo.id === editId ? { ...todo, text: editValue } : todo,
      ),
    );
    setEditId(null);
    setEditValue("");
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setEditId(null);
      setEditValue("");
    }
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Task Master</h1>
        <p >
          {todos.filter((t) => !t.completed).length} tasks remaining
        </p>
      </div>

      <div className="input-group">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button className="btn-add" onClick={addTodo}>
          Add
        </button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 && (
          <div className="empty-state">
            <p>No tasks yet. Add one above!</p>
          </div>
        )}

        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            {editId === todo.id ? (
              <div className="edit-mode">
                <input
                  className="edit-input"
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  autoFocus
                />
                <button className="btn-icon" onClick={saveEdit} title="Save">
                  💾
                </button>
                <button
                  className="btn-icon"
                  onClick={() => setEditId(null)}
                  title="Cancel"
                >
                  ✕
                </button>
              </div>
            ) : (
              <>
                <div
                  className="todo-content"
                  onClick={() => toggleComplete(todo.id)}
                >
                  <div className="checkbox"></div>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <div className="actions">
                  <button
                    className="btn-icon"
                    onClick={() => startEdit(todo)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => deleteTodo(todo.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
