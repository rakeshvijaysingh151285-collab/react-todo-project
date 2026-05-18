import './Statistics.css';

function Statistics({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = todos.filter(t => !t.completed).length;
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    { label: 'Total Todos', value: total, color: '#667eea' },
    { label: 'Completed', value: completed, color: '#51cf66' },
    { label: 'Active', value: active, color: '#ffa500' },
    { label: 'High Priority', value: highPriority, color: '#ff6b6b' }
  ];

  return (
    <div className="container statistics-container">
      <header className="stats-header">
        <h1>📊 Statistics</h1>
        <p>Track your productivity</p>
      </header>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value" style={{ color: stat.color }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="progress-section">
        <h2>Completion Rate</h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="progress-text">{completionRate}% Complete</p>
      </div>

      {todos.length === 0 && (
        <div className="empty-state">
          <p>No todos yet. Start adding tasks to see statistics!</p>
        </div>
      )}
    </div>
  );
}

export default Statistics;
