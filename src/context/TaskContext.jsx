import React, { createContext, useContext, useState, useMemo, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TaskContext = createContext()
export const useTasks = () => useContext(TaskContext)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useLocalStorage('tasks-filter', 'all')
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  const addTask = useCallback((task) => {
    setTasks(prev => {
      const next = [{ id: Date.now().toString(), text: task, completed: false }, ...prev]
      return next
    })
  }, [setTasks])

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [setTasks])

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [setTasks])

  const reorderTasks = useCallback((newTasks) => {
    setTasks(newTasks)
  }, [setTasks])

  const filtered = useMemo(() => {
    if (filter === 'all') return tasks
    if (filter === 'completed') return tasks.filter(t => t.completed)
    return tasks.filter(t => !t.completed)
  }, [tasks, filter])

  const value = useMemo(() => ({
    tasks,
    filtered,
    addTask,
    toggleTask,
    deleteTask,
    filter,
    setFilter,
    theme,
    setTheme,
    reorderTasks
  }), [tasks, filtered, addTask, toggleTask, deleteTask, filter, setFilter, theme, setTheme, reorderTasks])

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
