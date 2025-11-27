export interface DashboardStats {
  totalProjects: number;
  myTasks: number;
  inProgress: number;
  completed: number;
}

export interface Deadline {
  id: number;
  project: string;
  task: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  // Added properties that template expects
  projectName: string;
  taskName: string;
}

export interface ProjectProgress {
  id: number;
  name: string;
  progress: number;
  dueDate: string;
  teamMembers: number;
}
