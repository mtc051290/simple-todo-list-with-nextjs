"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
  ApiResponse,
} from "@/types/todo";
import TodoList from "@/components/TodoList";
import AddTodo from "@/components/AddTodo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faStar } from "@fortawesome/free-solid-svg-icons";

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Fetch todos on component mount
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch("/api/todos");
        const data: ApiResponse<Todo[]> = await response.json();

        if (data.success) {
          setTodos(data.data);
        } else {
          console.error("Failed to fetch todos:", data.message);
        }
      } catch (error) {
        console.error("Error fetching todos:", error);
      } finally {
        setIsInitialLoading(false);
      }
    };

    fetchTodos();
  }, []);

  // Add new todo
  const handleAddTodo = useCallback(async (text: string, owner: string) => {
    setIsLoading(true);
    try {
      const requestBody: CreateTodoRequest = { text, owner };
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data: ApiResponse<Todo> = await response.json();

      if (data.success) {
        setTodos((prevTodos) => [...prevTodos, data.data]);
      } else {
        console.error("Failed to create todo:", data.message);
      }
    } catch (error) {
      console.error("Error creating todo:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update todo
  const handleUpdateTodo = useCallback(
    async (id: string, updates: { text?: string; completed?: boolean }) => {
      // Optimistic update
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id
            ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
            : todo
        )
      );

      try {
        const requestBody: UpdateTodoRequest = updates;
        const response = await fetch(`/api/todos/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        });

        const data: ApiResponse<Todo | null> = await response.json();

        if (!data.success || !data.data) {
          // Revert optimistic update on failure
          setTodos((prevTodos) =>
            prevTodos.map((todo) => (todo.id === id ? { ...todo } : todo))
          );
          console.error("Failed to update todo:", data.message);
        } else {
          // Update with server response
          setTodos((prevTodos) =>
            prevTodos.map((todo) => (todo.id === id ? data.data! : todo))
          );
        }
      } catch (error) {
        console.error("Error updating todo:", error);
      }
    },
    []
  );

  // Delete todo
  const handleDeleteTodo = useCallback(async (id: string) => {
    // Optimistic update
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      const data: ApiResponse<{ id: string } | null> = await response.json();

      if (!data.success) {
        // Revert optimistic update on failure
        const response = await fetch("/api/todos");
        const todosData: ApiResponse<Todo[]> = await response.json();
        if (todosData.success) {
          setTodos(todosData.data);
        }
        console.error("Failed to delete todo:", data.message);
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  }, []);

  if (isInitialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mb-4 mx-auto"></div>
          <p className="text-white text-lg">Loading your todos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <FontAwesomeIcon
                icon={faRocket}
                className="w-12 h-12 text-purple-400"
              />
              <FontAwesomeIcon
                icon={faStar}
                className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-pulse"
              />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              MetaTodo
            </h1>
          </div>
          <p className="text-xl text-gray-300 mb-2">
            Your futuristic task manager
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </header>

        {/* Add Todo Form */}
        <div className="mb-8">
          <AddTodo onAdd={handleAddTodo} isLoading={isLoading} />
        </div>

        {/* Todo List */}
        <TodoList
          todos={todos}
          onUpdate={handleUpdateTodo}
          onDelete={handleDeleteTodo}
          isLoading={isInitialLoading}
        />
      </div>
    </div>
  );
}
