import { useState } from 'react';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import './TodoList.css';

function TodoList({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onDeleteCompleted,
  onUpdateTodo
}) {
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="container todo-list-container">
      <header className="todo-header">
        <h1>📝 My Todos</h1>
        <p>Organize your tasks and boost productivity</p>
      </header>

      <TodoForm onAddTodo={onAddTodo} />

      <div className="filters">
        <button
          onClick={() => setFilter('all')}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed ({completedCount})
        </button>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>✨ No todos yet! Create one to get started.</p>
        </div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggleTodo}
              onDelete={onDeleteTodo}
              onUpdate={onUpdateTodo}
            />
          ))}
        </ul>
      )}

      {completedCount > 0 && (
        <div className="todo-footer">
          <button
            onClick={onDeleteCompleted}
            className="btn btn-clear-completed"
          >
            Clear Completed ({completedCount})
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoList;
