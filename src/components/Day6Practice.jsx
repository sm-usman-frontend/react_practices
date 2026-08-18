

import { useState } from "react";

function Day6Practice() {
  // To-do items ko local state mein store karta hai
  const [todos, setTodos] = useState([]);

  // New todo input ki state
  const [todoText, setTodoText] = useState("");

  // Todo add karta hai
  const handleAddTodo = (event) => {
    event.preventDefault();

    if (todoText.trim() === "") {
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: todoText,
      completed: false,
    };

    // Existing todos ke sath new todo add
    setTodos([...todos, newTodo]);

    // Input clear
    setTodoText("");
  };

  // Todo delete karta hai
  const handleDeleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  // Todo complete/uncomplete karta hai
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Stats
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <section className="practice-card">
      <h2>Day 6 Practice</h2>

      <p className="practice-description">
        Conditional rendering and lists with .map() - build a To-Do list.
      </p>

      <div className="practice-box todo-app">
        <div className="todo-header">
          <h3>My Tasks</h3>
          <div className="todo-stats">
            <span className="stat-badge stat-active">{activeTodos} active</span>
            <span className="stat-badge stat-completed">{completedTodos} done</span>
          </div>
        </div>

        <form onSubmit={handleAddTodo} className="todo-input-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={todoText}
            onChange={(event) => setTodoText(event.target.value)}
            className="todo-input"
          />
          <button type="submit" className="todo-add-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </form>

        {/* Conditional Rendering: Empty State */}
        {todos.length === 0 && (
          <div className="todo-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
            <p>No tasks yet. Add one above!</p>
          </div>
        )}

        {/* Conditional Rendering: Todo List */}
        {todos.length > 0 && (
          <div className="todo-list">
            {todos.map((todo) => (
              <div
                className={
                  todo.completed
                    ? "todo-item todo-item--completed"
                    : "todo-item"
                }
                key={todo.id}
              >
                <button
                  className="todo-checkbox"
                  onClick={() => handleToggleTodo(todo.id)}
                  aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
                >
                  {todo.completed && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>

                <span
                  onClick={() => handleToggleTodo(todo.id)}
                  className="todo-text"
                >
                  {todo.text}
                </span>

                <button
                  className="todo-delete-btn"
                  onClick={() => handleDeleteTodo(todo.id)}
                  aria-label="Delete task"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Day6Practice;