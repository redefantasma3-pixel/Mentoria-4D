import { User, Tool, Task, Session } from './types';

export const MOCK_USER: User = {
  email: 'thamires@email.com',
  name: 'Thamires',
  xp: 540,
  level: 'Clareza',
  week: 3,
  type: 'Aluno',
};

export const MOCK_TOOLS_DATA: Tool[] = [
  { id: 1, name: 'Planilha Financeira', link: '#', category: 'Finanças', addedBy: 'mentor@4d.com' },
  { id: 2, name: 'Miro Board - Visão', link: '#', category: 'Estratégia', addedBy: 'mentor@4d.com' },
  { id: 3, name: 'Notion - Diário 4D', link: '#', category: 'Reflexão', addedBy: 'thamires@email.com' },
];

export const MOCK_TASKS_DATA: Task[] = [
  { id: 1, text: 'Revisar metas da semana', done: true, xp: 25 },
  { id: 2, text: 'Preencher Diário 4D', done: true, xp: 25 },
  { id: 3, text: 'Atualizar planilha de gastos', done: false, xp: 50 },
];

export const MOCK_SESSION: Session = {
  week: 3,
  topic: 'Foco, Disciplina e Consistência',
  date: 'Quarta-feira, 20:00',
  link: 'https://meet.google.com/lookup/mentoria4d-live',
};

export const MOTIVATIONAL_QUOTES: string[] = [
    "A consistência é o que transforma o mediano em excelente.",
    "O progresso, não a perfeição, é o que importa.",
    "Cada pequena tarefa concluída te aproxima do seu grande objetivo.",
    "A clareza precede o domínio.",
    "Sua disciplina hoje é sua liberdade amanhã."
];
