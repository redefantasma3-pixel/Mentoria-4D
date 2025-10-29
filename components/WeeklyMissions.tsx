import React, { useState, useRef, useEffect } from 'react';
import { Task } from '../types';
import Card from './ToolsLibrary'; 
import IconButton from './LoginScreen';
import { CheckIcon, TrashIcon, PencilIcon } from './icons/Icons';

interface WeeklyChecklistProps {
    tasks: Task[];
    onAddTask: (text: string) => void;
    onToggleTask: (id: number) => void;
    onDeleteTask: (id: number) => void;
    onEditTask: (id: number, newText: string) => void;
}

const WeeklyChecklist: React.FC<WeeklyChecklistProps> = ({ tasks, onAddTask, onToggleTask, onDeleteTask, onEditTask }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newTaskText, setNewTaskText] = useState('');
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editText, setEditText] = useState('');
    
    const addInputRef = useRef<HTMLInputElement>(null);
    const editInputRef = useRef<HTMLInputElement>(null);
    
    useEffect(() => {
        if (isAdding) {
            addInputRef.current?.focus();
        }
    }, [isAdding]);

    useEffect(() => {
        if (editingTaskId !== null) {
            editInputRef.current?.focus();
            editInputRef.current?.select();
        }
    }, [editingTaskId]);

    // --- Add Handlers ---
    const handleSaveAdd = () => {
        if (newTaskText.trim()) {
            onAddTask(newTaskText.trim());
            setNewTaskText('');
            // Keep the form open for easily adding multiple tasks
            addInputRef.current?.focus(); 
        }
    };
    
    const handleCancelAdd = () => {
        setIsAdding(false);
        setNewTaskText('');
    };
    
    const handleAddKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSaveAdd();
        if (e.key === 'Escape') handleCancelAdd();
    };
    
    // --- Edit Handlers ---
    const handleStartEdit = (task: Task) => {
        setEditingTaskId(task.id);
        setEditText(task.text);
        setIsAdding(false); // Close add form if open
    };

    const handleSaveEdit = () => {
        if (editText.trim() && editingTaskId !== null) {
            onEditTask(editingTaskId, editText.trim());
        }
        setEditingTaskId(null);
        setEditText('');
    };

    const handleCancelEdit = () => {
        setEditingTaskId(null);
        setEditText('');
    };
    
    const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSaveEdit();
        if (e.key === 'Escape') handleCancelEdit();
    };


    return (
        <Card
            title="Checklist Semanal"
            icon={CheckIcon}
            actions={
                !isAdding && <button className="btn-neon text-xs !py-1 !px-2" onClick={() => { setIsAdding(true); setEditingTaskId(null); }}>+ Adicionar</button>
            }
        >
            <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                {tasks.length > 0 ? tasks.map(task => (
                    <div key={task.id} className={`group flex items-center p-3 rounded-lg transition-colors ${task.done ? 'bg-green-900/30' : 'bg-black/20'}`}>
                        <button
                            onClick={() => onToggleTask(task.id)}
                            className={`w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center border-2 transition-all duration-300 ${task.done ? 'bg-purple-500 border-purple-500 shadow-[0_0_10px_rgba(166,76,255,0.8)]' : 'border-gray-600 hover:border-purple-500'}`}
                        >
                            {task.done && <CheckIcon className="w-4 h-4 text-white" />}
                        </button>
                        
                        {editingTaskId === task.id ? (
                            <input
                                ref={editInputRef}
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onKeyDown={handleEditKeyDown}
                                onBlur={handleSaveEdit}
                                className="flex-grow mx-3 bg-transparent border-b border-purple-500 text-white focus:outline-none"
                            />
                        ) : (
                             <p className={`flex-grow mx-3 font-medium ${task.done ? 'text-gray-500 line-through' : 'text-white'}`}>
                                {task.text}
                            </p>
                        )}
                        
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                            {!task.done && editingTaskId !== task.id && (
                                <IconButton icon={PencilIcon} label="Editar Tarefa" onClick={() => handleStartEdit(task)} />
                            )}
                            <IconButton icon={TrashIcon} label="Excluir Tarefa" onClick={() => onDeleteTask(task.id)} />
                        </div>
                    </div>
                )) : (
                     !isAdding && <p className="text-gray-500 text-center py-8">Sem tarefas. Adicione uma para começar a ganhar XP!</p>
                )}
            </div>
            
            {isAdding && (
                 <div className="mt-4 pt-4 border-t border-white/10">
                    <input
                        ref={addInputRef}
                        type="text"
                        placeholder="Adicionar nova tarefa e pressionar Enter"
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        onKeyDown={handleAddKeyDown}
                        className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                     <div className="flex justify-end gap-2 mt-3">
                        <button onClick={handleCancelAdd} className="text-gray-400 hover:text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Cancelar</button>
                        <button onClick={handleSaveAdd} className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-1 rounded-md text-sm transition-colors">Adicionar</button>
                    </div>
                </div>
            )}
        </Card>
    );
};

export default WeeklyChecklist;