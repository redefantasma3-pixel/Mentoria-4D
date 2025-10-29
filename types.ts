export interface User {
  email: string;
  name: string;
  xp: number;
  level: string;
  week: number;
  type: 'Aluno' | 'Mentor';
}

export interface Tool {
  id: number;
  name: string;
  link: string;
  category: string;
  addedBy: string;
}

export interface Task {
  id: number;
  text: string;
  done: boolean;
  xp: number;
}

export interface Session {
  week: number;
  topic: string;
  date: string;
  link: string;
}
