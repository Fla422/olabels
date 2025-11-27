export interface StatCard {
  icon: string;
  title: string;
  value: string;
  total?: string;
  progress?: number;
  subtitle?: string;
}

export interface Project {
  name: string;
  status: string;
  dueDate: string;
  tasksCompleted: number;
  totalTasks: number;
}

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  date: string;
  category?: string;
  project?: string;
  status?: string;
}

export interface ProjectBudget {
  name: string;
  total: number;
  spent: number;
  remaining: number;
}

export interface Message {
  sender: 'user' | 'pm';
  senderName: string;
  text: string;
  timestamp: string;
  category?: string;
}

export interface Milestone {
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'upcoming';
}

export interface Task {
  name: string;
  team: string;
  dateRange: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Upcoming';
}

export interface TimelinePhase {
  name: string;
  startDate?: string;
  endDate?: string;
  progress?: number;
}
