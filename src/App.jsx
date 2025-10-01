import React from 'react';
import { TaskProvider } from './context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';

export default function App() {
  return (
    <TaskProvider>
      <div className="app">
        <header className="header">
          <h1>TodoApp</h1>
          <ThemeToggle />
        </header>
        <main>
          <TaskForm />
          <TaskList />
        </main>
        <footer className="footer">
          <p>Drag and drop to reorder list</p>
        </footer>
      </div>
    </TaskProvider>
  );
}
