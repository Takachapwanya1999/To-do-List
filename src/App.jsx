import React, { useState, useEffect, useRef } from 'react'
import TodoList from './components/TodoList🎓'

const STORAGE_KEY = 'todo_list_v1'

function App() {
  const [todos, setTodos] = useState(() => { 
    try { 
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch { 
    return []
    }
  })

  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const inputRef = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(todos)) } catch {}
  }, [todos])

  function addTodo(e) {
    if (e) e.preventDefault()
    if (!text.trim()) return
    setTodos(prev => [
      { id: Date.now(), text: text.trim(), editing: false, completed: false },
      ...prev
    ])
    setText('')
    inputRef.current?.focus()
  }

  function updateTodo(id, newText) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText, editing: false } : t))
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function toggleEditing(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, editing: !t.editing } : t))
  }

  function toggleComplete(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>Fancy To‑do</h1>
        <p className="subtitle">A polished React.js to‑do list — add, edit, delete, and persist tasks.</p>
      </header>

      <form onSubmit={addTodo} className="add-form">
        <input
          ref={inputRef}
          placeholder="What needs doing? (Enter to add)"
          value={text}
          onChange={e => setText(e.target.value)}
          aria-label="New task"
        />
        <button type="submit" className="primary">Add</button>
      </form>

      <section className="controls">
        <div className="filters">
          <button className={filter==='all'? 'active':''} onClick={() => setFilter('all')}>All</button>
          <button className={filter==='active'? 'active':''} onClick={() => setFilter('active')}>Active</button>
          <button className={filter==='completed'? 'active':''} onClick={() => setFilter('completed')}>Completed</button>
        </div>
        <div className="meta">
          <span>{remaining} left</span>
          <button onClick={clearCompleted} className="muted">Clear completed</button>
        </div>
      </section>

      <TodoList
        todos={filtered}
        onUpdate={updateTodo}
        onDelete={deleteTodo}
        onToggleEdit={toggleEditing}
        onToggleComplete={toggleComplete}
      />

      <footer className="footer">Built with React hooks — demonstrates components, state, props, and effects.</footer>
    </div>
  )
}

export default App
