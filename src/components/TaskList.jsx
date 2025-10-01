import React, { useCallback } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskItem from './TaskItem'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'

export default function TaskList(){
  const { filtered, filter, setFilter, reorderTasks } = useTasks()

  const onDragEnd = useCallback((result) => {
    if(!result.destination) return
    const src = result.source.index
    const dest = result.destination.index
    const items = Array.from(filtered)
    const [moved] = items.splice(src,1)
    items.splice(dest,0,moved)
    // Note: reordering only within the filtered view may produce surprising order;
    // for simplicity we persist the reordered filtered list into storage.
    reorderTasks(items)
  }, [filtered, reorderTasks])

  return (
    <>
      <div className="filters" role="tablist">
        <button className={'filter-btn ' + (filter==='all'?'active':'')} onClick={()=>setFilter('all')}>All</button>
        <button className={'filter-btn ' + (filter==='pending'?'active':'')} onClick={()=>setFilter('pending')}>Pending</button>
        <button className={'filter-btn ' + (filter==='completed'?'active':'')} onClick={()=>setFilter('completed')}>Completed</button>
      </div>

      <div className="list" aria-live="polite">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="tasks">
            {(provided)=>(
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {filtered.map((task, idx) => (
                  <Draggable key={task.id} draggableId={task.id} index={idx}>
                    {(p, snapshot)=>(
                      <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps} className={snapshot.isDragging ? 'task-card dragging' : 'task-card'}>
                        <TaskItem task={task} />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </>
  )
}
