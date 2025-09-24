import { Todo } from "@/types/todo";

// Mock data storage (in real app, this would be a database)
export const mockTodos: Todo[] = [
  {
    id: "1",
    text: "Learn Next.js",
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    owner: "user1",
  },
  {
    id: "2",
    text: "Build TODO app",
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    owner: "user2",
  },
];

export const getTodos = (): Todo[] => mockTodos;

export const getTodosByOwner = (owner: string): Todo[] => {
  return mockTodos.filter((todo) => todo.owner === owner);
};

export const addTodo = (todo: Todo): void => {
  mockTodos.push(todo);
};
export const updateTodo = (id: string, updates: Partial<Todo>): Todo | null => {
  const todoIndex = mockTodos.findIndex((t) => t.id === id);
  if (todoIndex === -1) return null;

  mockTodos[todoIndex] = { ...mockTodos[todoIndex], ...updates };
  return mockTodos[todoIndex];
};
export const deleteTodo = (id: string): boolean => {
  const todoIndex = mockTodos.findIndex((t) => t.id === id);
  if (todoIndex === -1) return false;

  mockTodos.splice(todoIndex, 1);
  return true;
};
export const getTodo = (id: string): Todo | null => {
  return mockTodos.find((t) => t.id === id) || null;
};
