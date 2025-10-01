import React, { useState, useCallback } from 'react'
import { useTasks } from '../context/TaskContext'

export default React.memo(function TaskForm(){
  const [text, setText] = useState('')
  const { addTask } = useTasks()

  const onSubmit = useCallback((e) => {
    e && e.preventDefault()
    const trimmed = text.trim()
    if(!trimmed) return alert('Please enter a task') // simple validation
    addTask(trimmed)
    setText('')
  }, [text, addTask])

  return (
    <form className="form" onSubmit={onSubmit}>
      <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="Add a new task..." />
      <button className="btn" type="submit">Add</button>
    </form>
  )
})
