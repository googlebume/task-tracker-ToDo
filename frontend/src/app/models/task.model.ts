export interface Task {
  id: string;
  title: string;
  isCompleated: boolean;
  isImportant: boolean;
  createdAt: string;
  updatedAt: string;
  notes?: Note[];
}

export interface Note {
  id: string;
  text: string;
  taskId: string;
  createdAt: string;
}
