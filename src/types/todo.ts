export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  owner: string;
}

export interface CreateTodoRequest {
  text: string;
  owner: string;
}

export interface UpdateTodoRequest {
  text?: string;
  completed?: boolean;
  owner?: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
