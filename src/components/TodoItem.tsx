"use client";

import React, { memo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faTrash,
  faCheck,
  faUndo,
} from "@fortawesome/free-solid-svg-icons";
import { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => void;
  onToggle: (id: string, completed: boolean) => void;
  isEditing: boolean;
  editText: string;
  onEditTextChange: (text: string) => void;
  onStartEdit: (id: string, text: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, text: string) => void;
}

const TodoItem = memo<TodoItemProps>(
  ({
    todo,
    onDelete,
    onToggle,
    isEditing,
    editText,
    onEditTextChange,
    onStartEdit,
    onCancelEdit,
    onSaveEdit,
  }) => {
    const handleToggle = () => {
      onToggle(todo.id, !todo.completed);
    };

    const handleEdit = () => {
      onStartEdit(todo.id, todo.text);
    };

    const handleDelete = () => {
      onDelete(todo.id);
    };

    const handleSave = () => {
      if (editText.trim()) {
        onSaveEdit(todo.id, editText.trim());
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        handleSave();
      } else if (e.key === "Escape") {
        onCancelEdit();
      }
    };

    return (
      <div className="group relative flex items-center gap-4 p-4 bg-gradient-to-r from-slate-900/20 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl hover:border-purple-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
        {/* Toggle Button */}
        <button
          onClick={handleToggle}
          className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-300 ${
            todo.completed
              ? "bg-gradient-to-r from-green-500 to-emerald-600 border-green-400 text-white"
              : "border-purple-400 hover:border-purple-300 hover:bg-purple-500/10"
          }`}
          aria-label={
            todo.completed ? "Mark as incomplete" : "Mark as complete"
          }
        >
          {todo.completed && (
            <FontAwesomeIcon icon={faCheck} className="w-3 h-3" />
          )}
        </button>

        {/* Todo Text */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => onEditTextChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className="w-full px-3 py-2 bg-slate-800/50 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              autoFocus
            />
          ) : (
            <span
              className={`text-lg transition-all duration-300 ${
                todo.completed
                  ? "line-through text-gray-500"
                  : "text-white group-hover:text-purple-200"
              }`}
            >
              {todo.text} - {todo.owner}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 hover:text-green-300 transition-all duration-200"
                aria-label="Save changes"
              >
                <FontAwesomeIcon icon={faCheck} className="w-4 h-4" />
              </button>
              <button
                onClick={onCancelEdit}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 hover:text-gray-300 transition-all duration-200"
                aria-label="Cancel editing"
              >
                <FontAwesomeIcon icon={faUndo} className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 hover:text-blue-300 transition-all duration-200"
                aria-label="Edit todo"
              >
                <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 hover:text-red-300 transition-all duration-200"
                aria-label="Delete todo"
              >
                <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
);

TodoItem.displayName = "TodoItem";

export default TodoItem;
