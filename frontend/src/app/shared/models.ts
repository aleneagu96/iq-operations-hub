export interface DashboardData {
  activeProjects: {
    total: number;
    change: number;
  };
  tasks: {
    completed: number;
    pending: number;
    change: number;
  };
  teamWorkload: TeamWorkload;
  weeklyTasks: TaskTrendPoint[];
  monthlyTasks: TaskTrendPoint[];
  projectProgress: ProjectProgress[];
  recentActivity: Activity[];
}

export interface TeamWorkload {
  assigned: number;
  capacity: number;
  members: TeamMember[];
}

export interface TaskTrendPoint {
  label: string;
  completed: number;
  pending: number;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  assignedTasks: number;
  completedTasks: number;
  color: string;
}

export interface ProjectProgress {
  name: string;
  organization: string;
  progress: number;
  dueDate: string;
  initials: string[];
  status: 'On track' | 'At risk' | 'Completed';
  color: string;
}

export interface Activity {
  person: string;
  initials: string;
  action: string;
  target: string;
  time: string;
  color: string;
}

export interface TaskItem {
  id: string;
  title: string;
  project: string;
  description: string;
  status: 'To do' | 'In progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignee: string;
  initials: string;
  color: string;
}
