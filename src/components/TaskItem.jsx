import React, { useCallback } from 'react'
import { useTasks } from '../context/TaskContext'

export default React.memo(function TaskItem({ task }){
  const { toggleTask, deleteTask } = useTasks()
  const onToggle = useCallback(()=> toggleTask(task.id), [toggleTask, task.id])
  const onDelete = useCallback(()=> {
    if(window.confirm('Delete this task?')) deleteTask(task.id)
  }, [deleteTask, task.id])

  return (
    <div className={task.completed ? 'completed' : ''} style={{display:'flex',alignItems:'center',width:'100%'}}>
      <div className="check" onClick={onToggle} aria-label="toggle">
        {task.completed ? '✓' : ''}
      </div>
      <div className="task-title">{task.text}</div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <div className="task-meta">{new Date(parseInt(task.id)).toLocaleDateString()}</div>
        <button className="delete" onClick={onDelete} aria-label="delete">Delete</button>
      </div>
    </div>
  )
})
