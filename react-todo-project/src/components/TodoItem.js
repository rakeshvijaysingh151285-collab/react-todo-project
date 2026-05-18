import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff6b6b';
      case 'medium':
        return '#ffa500';
      case 'low':
        return '#51cf66';
      default:
        return '#999';
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <div className="todo-content">
        <span className="todo-text">{todo.text}</span>
        <span
          className="todo-priority"
          style={{ backgroundColor: getPriorityColor(todo.priority) }}
        >
          {todo.priority}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="btn btn-delete"
        title="Delete todo"
      >
        🗑️
      </button>
    </li>
  );
}

export default TodoItem;
