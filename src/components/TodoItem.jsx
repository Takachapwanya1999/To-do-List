import React, { useState, useEffect, useRef } from 'react'

export default function TodoItem({ todo, onUpdate, onDelete, onToggleEdit, onToggleComplete }) {
  const [value, setValue] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    setValue(todo.text)
  }, [todo.text])

  useEffect(() => {
    if (todo.editing) inputRef.current?.focus()
  }, [todo.editing])

  function save() {
    const v = value.trim()
    if (!v) return
    onUpdate(todo.id, v)
  }

  function onKey(e) {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') onToggleEdit(todo.id)
  }

  return (
    <li className={`todo-item ${todo.completed? 'completed':''}`}>
      <label className="left">
        <input
          type="checkbox"
          checked={!!todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          aria-label={`Mark ${todo.text} as completed`}
        />
      </label>

      {todo.editing ? (
        <div className="edit">
          <input
            ref={inputRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={onKey}
            aria-label="Edit task"
          />
          <button onClick={save} className="primary">Save</button>
          <button onClick={() => onToggleEdit(todo.id)} className="muted">Cancel</button>
        </div>
      ) : (
        <>
          <span className="text" onDoubleClick={() => onToggleEdit(todo.id)}>{todo.text}</span>
          <div className="actions">
            <button onClick={() => onToggleEdit(todo.id)}>Edit</button>
            <button onClick={() => onDelete(todo.id)} className="danger">Delete</button>
          </div>
        </>
      )}
    </li>
  )
}
