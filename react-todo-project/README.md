# React Todo App - Practice Project

A complete, production-ready Todo App built with React. This project covers all major React concepts from basics to advanced.

## 🎯 What You'll Learn

✅ Functional Components  
✅ Hooks (useState, useEffect)  
✅ Props & State Management  
✅ Event Handling  
✅ Conditional Rendering  
✅ Lists & Keys  
✅ Forms & Input Handling  
✅ React Router (Navigation)  
✅ LocalStorage (Data Persistence)  
✅ CSS Styling  
✅ Component Composition  

## 📁 Project Structure

```
react-todo-project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js       # Navigation bar with routing
│   │   ├── Navigation.css
│   │   ├── TodoForm.js         # Form to add new todos
│   │   ├── TodoForm.css
│   │   ├── TodoItem.js         # Individual todo item
│   │   └── TodoItem.css
│   ├── pages/
│   │   ├── TodoList.js         # Main todo list page
│   │   ├── TodoList.css
│   │   ├── Statistics.js       # Stats & progress page
│   │   ├── Statistics.css
│   │   ├── NotFound.js         # 404 page
│   │   └── NotFound.css
│   ├── App.js                  # Main app component
│   ├── App.css
│   ├── index.js                # Entry point
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Create React App (if you haven't already)

```bash
# Option 1: Use this project directly
cd react-todo-project
npm install

# Option 2: Create from scratch
npx create-react-app react-todo-project
cd react-todo-project
npm install react-router-dom
```

### 2. Start the Development Server

```bash
npm start
```

The app opens at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

## 📝 Features

### ✨ Main Features
- ✅ Add todos with text and priority level
- ✅ Mark todos as complete/incomplete
- ✅ Delete individual todos
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear all completed todos
- ✅ View statistics and completion rate
- ✅ Data persists in browser (localStorage)
- ✅ Responsive design
- ✅ Smooth animations

### 🎨 UI Components

1. **Navigation** - Route between pages
2. **TodoForm** - Add new todos with priority
3. **TodoItem** - Individual todo with actions
4. **TodoList** - Main list with filtering
5. **Statistics** - Progress tracking
6. **NotFound** - 404 page

## 🎓 Learning Concepts

### Basic Concepts
- Functional components
- JSX syntax
- Props passing

### State Management
- `useState` hook
- State updates
- Multiple state variables

### Side Effects
- `useEffect` hook
- Data persistence (localStorage)
- Cleanup

### Advanced Concepts
- React Router (Navigation)
- Component composition
- Conditional rendering
- List rendering with keys
- Event handling
- Form handling

### Styling
- CSS modules
- Inline styles
- Responsive design
- Animations

## 💪 Exercises

### Exercise 1: Add Edit Functionality
Modify `TodoItem.js` to allow editing todo text:
- Add an edit button
- Show input field when editing
- Save changes on blur or Enter key

**Hint:** Use state to track edit mode

### Exercise 2: Add Due Dates
Extend the form to include due dates:
- Add date picker in TodoForm
- Display due date in TodoItem
- Show overdue items in red

### Exercise 3: Add Categories/Tags
Allow todos to have categories:
- Add category field in form
- Filter by category
- Show category colors

### Exercise 4: Add Search Feature
Add search functionality:
- Search box in TodoList
- Filter todos by search term
- Search in title and description

### Exercise 5: Add Recurring Todos
Create todos that repeat:
- Daily, weekly, monthly options
- Auto-create new todo when one completes
- Show next occurrence date

### Exercise 6: Export/Import
Add backup functionality:
- Export todos as JSON
- Import from file
- Download as CSV

### Exercise 7: Dark Mode
Implement theme switcher:
- Add dark mode toggle in Navigation
- Save preference in localStorage
- Use CSS variables for theming

### Exercise 8: Notifications
Add toast notifications:
- Show when todo is added/deleted
- Show completion messages
- Auto-dismiss after 3 seconds

## 📚 Key React Patterns Used

### 1. Lifting State Up
```javascript
// State in App.js, passed to children
const [todos, setTodos] = useState([]);
<TodoList todos={todos} onAddTodo={addTodo} />
```

### 2. Event Handlers
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  // Handle submission
};
```

### 3. Conditional Rendering
```javascript
{filteredTodos.length === 0 ? (
  <div>No todos</div>
) : (
  <ul>...</ul>
)}
```

### 4. List Rendering with Keys
```javascript
{todos.map(todo => (
  <TodoItem key={todo.id} todo={todo} />
))}
```

### 5. Props Drilling
```javascript
<TodoList todos={todos} onAddTodo={addTodo} ... />
```

## 🔗 Real-World Integration

To connect this to a real API:

### 1. Replace localStorage with API calls

```javascript
// Instead of localStorage
useEffect(() => {
  fetch('/api/todos')
    .then(res => res.json())
    .then(data => setTodos(data));
}, []);
```

### 2. Add create/update/delete API calls

```javascript
const addTodo = async (text, priority) => {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, priority })
  });
  const newTodo = await res.json();
  setTodos([...todos, newTodo]);
};
```

### 3. Add authentication

```javascript
useEffect(() => {
  const token = localStorage.getItem('authToken');
  fetch('/api/todos', {
    headers: { 'Authorization': `Bearer ${token}` }
  })...
}, []);
```

## 🌍 Deployment

### Deploy to Vercel (Easiest)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

### Deploy to GitHub Pages

```bash
npm install gh-pages --save-dev
```

Add to package.json:
```json
{
  "homepage": "https://yourusername.github.io/react-todo-app",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

Then:
```bash
npm run deploy
```

## 🛠️ Useful Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (⚠️ irreversible)
npm run eject
```

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
# Use a different port
PORT=3001 npm start
```

**Module not found?**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Changes not reflecting?**
```bash
# Clear cache and restart
npm cache clean --force
npm start
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Complete React Guide](../react-complete-guide.md)
- [MDN - React](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/React_getting_started)

## 🎉 Next Steps

1. **Complete the exercises** above
2. **Connect to a backend API** (Node.js/Express)
3. **Add more features** (recurring todos, notifications, etc.)
4. **Deploy your app** (Vercel, Netlify, GitHub Pages)
5. **Contribute to open source** projects
6. **Learn TypeScript** for better type safety
7. **Learn State Management** (Redux, Zustand, Context API)

---

Happy coding! 🚀

**Questions?** Check the complete guide: [react-complete-guide.md](../react-complete-guide.md)
