"use client";

import React, { memo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

interface AddTodoProps {
  onAdd: (text: string, owner: string) => void;
  isLoading: boolean;
}

const AddTodo = memo<AddTodoProps>(({ onAdd, isLoading }) => {
  const [text, setText] = useState("");
  const [owner, setOwner] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onAdd(text.trim(), owner.trim());
      setText("");
      setOwner("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-center gap-3 p-4 bg-gradient-to-r from-slate-900/30 to-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl focus-within:border-purple-400/50 transition-all duration-300 focus-within:shadow-lg focus-within:shadow-purple-500/10">
        <div className="flex-1">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a new todo..."
            className="w-full bg-transparent text-white text-lg placeholder-gray-400 focus:outline-none"
            disabled={isLoading}
          />
        </div>

        <div className="flex-1">
          <input
            type="text"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Owner..."
            className="w-full bg-transparent text-white text-lg placeholder-gray-400 focus:outline-none"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={!text.trim() || isLoading}
          className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium transition-all duration-300 hover:from-purple-500 hover:to-pink-500 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
          aria-label="Add todo"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <FontAwesomeIcon icon={faPlus} className="w-5 h-5" />
          )}
        </button>
      </div>
    </form>
  );
});

AddTodo.displayName = "AddTodo";

export default AddTodo;
