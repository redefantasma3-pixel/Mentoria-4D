import React, { useState } from 'react';
import { Tool } from '../types';
import Card from './ToolsLibrary';
import IconButton from './LoginScreen';
import { BookOpenIcon, TrashIcon } from './icons/Icons';

interface ToolsHubProps {
    tools: Tool[];
    onAddTool: (name: string, link: string, category: string) => void;
    onDeleteTool: (id: number) => void;
}

const ToolsHub: React.FC<ToolsHubProps> = ({ tools, onAddTool, onDeleteTool }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newName, setNewName] = useState('');
    const [newLink, setNewLink] = useState('https://');

    const handleSave = () => {
        if (newName.trim() && newLink.trim() !== 'https://' && newLink.trim() !== '') {
            onAddTool(newName, newLink, 'Geral');
            setIsAdding(false);
            setNewName('');
            setNewLink('https://');
        } else {
            alert('Por favor, preencha o nome e o link da ferramenta.');
        }
    };

    const handleCancel = () => {
        setIsAdding(false);
        setNewName('');
        setNewLink('https://');
    };

    return (
        <Card
            title="Hub de Ferramentas"
            icon={BookOpenIcon}
            actions={
                !isAdding && (
                    <button className="btn-neon text-xs !py-1 !px-2" onClick={() => setIsAdding(true)}>+ Adicionar</button>
                )
            }
        >
            {isAdding && (
                <div className="bg-black/30 p-3 rounded-lg mb-4">
                    <div className="space-y-3">
                         <input
                            type="text"
                            placeholder="Nome da Ferramenta"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            autoFocus
                        />
                         <input
                            type="text"
                            value={newLink}
                            onChange={(e) => setNewLink(e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                    <div className="flex justify-end gap-2 mt-3">
                        <button onClick={handleCancel} className="text-gray-400 hover:text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">Cancelar</button>
                        <button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-1 rounded-md text-sm transition-colors">Salvar</button>
                    </div>
                </div>
            )}
            <div className={`space-y-2 ${isAdding ? 'max-h-32' : 'max-h-56'} overflow-y-auto pr-2 transition-all duration-300`}>
                {tools.length > 0 ? tools.map(tool => (
                    <div key={tool.id} className="group flex items-center justify-between bg-black/20 p-3 rounded-lg hover:bg-black/40 transition-colors">
                        <div>
                            <a href={tool.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-white group-hover:text-cyan-400 transition-colors">{tool.name}</a>
                            <p className="text-xs text-gray-500">Adicionado por: {tool.addedBy.split('@')[0]}</p>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                             <IconButton icon={TrashIcon} label="Excluir Ferramenta" onClick={() => onDeleteTool(tool.id)} />
                        </div>
                    </div>
                )) : (
                    <p className="text-gray-500 text-center py-8">Nenhuma ferramenta adicionada para esta semana.</p>
                )}
            </div>
        </Card>
    );
};

export default ToolsHub;
