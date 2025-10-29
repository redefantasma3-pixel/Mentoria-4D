import React, { useState, useEffect } from 'react';
import { User, Tool, Task } from './types';
import { MOCK_USER, MOCK_TOOLS_DATA, MOCK_TASKS_DATA } from './constants';

import Header from './components/Header';
import DigitalRoom from './components/Dashboard'; 
import ToolsHub from './components/NextSession'; 
import WeeklyChecklist from './components/WeeklyMissions';
import ProgressDashboard from './components/ProfileSummary';

const App: React.FC = () => {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [tools, setTools] = useState<Tool[]>(MOCK_TOOLS_DATA);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS_DATA);

  // --- Task Handlers ---
  const handleAddTask = (text: string) => {
    const newTask: Task = { id: Date.now(), text, done: false, xp: 25 };
    setTasks(prev => [...prev, newTask]);
  };

  const handleToggleTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    setTasks(prevTasks =>
      prevTasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );

    // Add or remove XP based on task completion status
    const xpChange = task.done ? -task.xp : task.xp;
    setUser(prevUser => ({...prevUser, xp: prevUser.xp + xpChange}));
  };

  const handleDeleteTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    // If a completed task is deleted, remove its XP
    if (task && task.done) {
        setUser(prevUser => ({...prevUser, xp: prevUser.xp - task.xp}));
    }
    setTasks(prev => prev.filter(t => t.id !== id));
  };
  
  const handleEditTask = (id: number, newText: string) => {
      setTasks(prev => prev.map(task => task.id === id ? {...task, text: newText} : task));
  };

  // --- Tool Handlers ---
  const handleAddTool = (name: string, link: string, category: string) => {
      const newTool: Tool = { id: Date.now(), name, link, category, addedBy: user.email };
      setTools(prev => [...prev, newTool]);
  };

  const handleDeleteTool = (id: number) => {
      setTools(prev => prev.filter(tool => tool.id !== id));
  };

  return (
    <div className="min-h-screen text-white overflow-hidden">
        <Header user={user} />
        <main className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
            <div className="flex flex-col gap-6">
                <DigitalRoom />
                <ToolsHub tools={tools} onAddTool={handleAddTool} onDeleteTool={handleDeleteTool} />
                <WeeklyChecklist 
                    tasks={tasks}
                    onAddTask={handleAddTask}
                    onToggleTask={handleToggleTask}
                    onDeleteTask={handleDeleteTask}
                    onEditTask={handleEditTask}
                />
                <ProgressDashboard tasks={tasks} user={user} />
            </div>
        </main>
    </div>
  );
};

export default App;
