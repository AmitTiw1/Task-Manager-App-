import React, { useEffect } from 'react'
import { useTasks } from '../context/TaskContext'

export default function ThemeToggle(){
  const { theme, setTheme } = useTasks()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
  }, [theme])

  return (
    <div>
      <label style={{display:'flex',alignItems:'center',gap:8}}>
        <input type="checkbox" checked={theme==='dark'} onChange={(e)=>setTheme(e.target.checked ? 'dark' : 'light')} />
        <span style={{fontSize:13}}>{theme==='dark' ? 'Dark' : 'Light'}</span>
      </label>
    </div>
  )
}
