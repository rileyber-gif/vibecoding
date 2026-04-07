export type TaskType = 'exam' | 'homework' | 'essay' | 'other';

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  completed: boolean;
  createdAt: number;
}

export interface StudySession {
  id: string;
  startTime: number;
  duration: number; // in seconds
  taskTitle?: string;
}

export interface Competitor {
  id: string;
  name: string;
  studyTime: number; // total seconds
  isUser?: boolean;
  avatar: string;
}
