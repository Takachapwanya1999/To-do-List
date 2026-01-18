import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onUpdate, onDelete, onToggleEdit, onToggleComplete }) {
  if (!todos.length) return <p className="empty">No tasks yet.</p>
  return (
    <ul className="todo-list">
      {todos.map(t => (
        <TodoItem
          key={t.id}
          todo={t}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleEdit={onToggleEdit}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  )
}
