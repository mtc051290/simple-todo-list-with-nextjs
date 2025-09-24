"use client";

import React, { memo, useState, useCallback, useEffect } from "react";
import { Todo } from "@/types/todo";
import TodoItem from "./TodoItem";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilter,
  faCheckCircle,
  faCircle,
  faList,
} from "@fortawesome/free-solid-svg-icons";

interface TodoListProps {
  todos: Todo[];
  onUpdate: (
    id: string,
    updates: { text?: string; completed?: boolean }
  ) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

type FilterType = "all" | "active" | "completed";

const TodoList = memo<TodoListProps>(
  ({ todos, onUpdate, onDelete, isLoading }) => {
    const [filter, setFilter] = useState<FilterType>("all");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editText, setEditText] = useState("");
    const [selectedOwner, setSelectedOwner] = useState<string>("");

    const filteredTodos = todos.filter((todo) => {
      if (selectedOwner && todo.owner !== selectedOwner) {
        return false;
      }

      switch (filter) {
        case "active":
          return !todo.completed;
        case "completed":
          return todo.completed;
        default:
          return true;
      }
    });

    const handleStartEdit = useCallback((id: string, text: string) => {
      setEditingId(id);
      setEditText(text);
    }, []);

    const handleCancelEdit = useCallback(() => {
      setEditingId(null);
      setEditText("");
    }, []);

    const handleSaveEdit = useCallback(
      (id: string, text: string) => {
        onUpdate(id, { text });
        setEditingId(null);
        setEditText("");
      },
      [onUpdate]
    );

    const handleToggle = useCallback(
      (id: string, completed: boolean) => {
        onUpdate(id, { completed });
      },
      [onUpdate]
    );

    const completedCount = todos.filter((todo) => todo.completed).length;
    const totalCount = todos.length;
    const activeCount = totalCount - completedCount;

    const ownerList: string[] = [];
    todos.map((todo) => {
      if (!ownerList.includes(todo.owner)) {
        ownerList.push(todo.owner);
      }
    });

    const filterButtons: Array<{
      key: FilterType;
      label: string;
      icon: typeof faList;
      count: number;
    }> = [
      { key: "all", label: "All", icon: faList, count: totalCount },
      { key: "active", label: "Active", icon: faCircle, count: activeCount },
      {
        key: "completed",
        label: "Completed",
        icon: faCheckCircle,
        count: completedCount,
      },
    ];

    if (isLoading && todos.length === 0) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Filter Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faFilter}
              className="text-purple-400 w-5 h-5"
            />
            <span className="text-white font-medium">Filter:</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-900/30 backdrop-blur-sm border border-purple-500/20 rounded-xl p-1">
            {filterButtons.map(({ key, label, icon, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  filter === key
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                    : "text-gray-300 hover:text-white hover:bg-purple-500/20"
                }`}
              >
                <FontAwesomeIcon icon={icon} className="w-4 h-4" />
                <span className="font-medium">{label}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-bold ${
                    filter === key ? "bg-white/20" : "bg-purple-500/20"
                  }`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        {totalCount > 0 && (
          <div className="flex items-center justify-center gap-6 p-4 bg-gradient-to-r from-slate-900/20 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{totalCount}</div>
              <div className="text-sm text-gray-400">Total</div>
            </div>
            <div className="w-px h-12 bg-purple-500/30"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">
                {activeCount}
              </div>
              <div className="text-sm text-gray-400">Active</div>
            </div>
            <div className="w-px h-12 bg-purple-500/30"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {completedCount}
              </div>
              <div className="text-sm text-gray-400">Completed</div>
            </div>
            <div className="text-center">
              {/* <div className="text-2xl font-bold text-green-400">
                {completedCount}
              </div>
              <div className="text-sm text-gray-400">Owner</div> */}
              <select
                className="bg-slate-800/50 border border-purple-400/30 rounded-lg text-white px-3 py-1 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                onChange={(e) => {
                  const selectedOwner = e.target.value;
                  setSelectedOwner(selectedOwner);
                }}
              >
                {ownerList.map((owner, index) => (
                  <option key={index} value={owner} className="bg-slate-800">
                    {owner}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Todo Items */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {filter === "all" ? "No todos yet" : `No ${filter} todos`}
              </h3>
              <p className="text-gray-400">
                {filter === "all"
                  ? "Add your first todo above to get started!"
                  : `You don't have any ${filter} todos right now.`}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={onDelete}
                onToggle={handleToggle}
                isEditing={editingId === todo.id}
                editText={editText}
                onEditTextChange={setEditText}
                onStartEdit={handleStartEdit}
                onCancelEdit={handleCancelEdit}
                onSaveEdit={handleSaveEdit}
              />
            ))
          )}
        </div>
      </div>
    );
  }
);

TodoList.displayName = "TodoList";

export default TodoList;
