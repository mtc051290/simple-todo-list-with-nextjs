import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoItem from "@/components/TodoItem";
import { Todo } from "@/types/todo";

const mockTodo: Todo = {
  id: "1",
  text: "Test todo",
  completed: false,
  createdAt: "2023-01-01T00:00:00.000Z",
  updatedAt: "2023-01-01T00:00:00.000Z",
};

const defaultProps = {
  todo: mockTodo,
  onDelete: jest.fn(),
  onToggle: jest.fn(),
  isEditing: false,
  editText: "",
  onEditTextChange: jest.fn(),
  onStartEdit: jest.fn(),
  onCancelEdit: jest.fn(),
  onSaveEdit: jest.fn(),
};

describe("TodoItem", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders todo text correctly", () => {
    render(<TodoItem {...defaultProps} />);
    expect(screen.getByText("Test todo")).toBeInTheDocument();
  });

  it("shows completed state correctly", () => {
    const completedTodo = { ...mockTodo, completed: true };
    render(<TodoItem {...defaultProps} todo={completedTodo} />);

    const todoText = screen.getByText("Test todo");
    expect(todoText).toHaveClass("line-through");
  });

  it("calls onToggle when toggle button is clicked", () => {
    render(<TodoItem {...defaultProps} />);

    const toggleButton = screen.getByLabelText("Mark as complete");
    fireEvent.click(toggleButton);

    expect(defaultProps.onToggle).toHaveBeenCalledWith("1", true);
  });

  it("calls onStartEdit when edit button is clicked", () => {
    render(<TodoItem {...defaultProps} />);

    const editButton = screen.getByLabelText("Edit todo");
    fireEvent.click(editButton);

    expect(defaultProps.onStartEdit).toHaveBeenCalledWith("1", "Test todo");
  });

  it("calls onDelete when delete button is clicked", () => {
    render(<TodoItem {...defaultProps} />);

    const deleteButton = screen.getByLabelText("Delete todo");
    fireEvent.click(deleteButton);

    expect(defaultProps.onDelete).toHaveBeenCalledWith("1");
  });

  it("shows edit input when in editing mode", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const input = screen.getByDisplayValue("Updated text");
    expect(input).toBeInTheDocument();
    expect(screen.queryByText("Test todo")).not.toBeInTheDocument();
  });

  it("calls onEditTextChange when edit input changes", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const input = screen.getByDisplayValue("Updated text");
    fireEvent.change(input, { target: { value: "New text" } });

    expect(defaultProps.onEditTextChange).toHaveBeenCalledWith("New text");
  });

  it("calls onSaveEdit when save button is clicked in edit mode", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const saveButton = screen.getByLabelText("Save changes");
    fireEvent.click(saveButton);

    expect(defaultProps.onSaveEdit).toHaveBeenCalledWith("1", "Updated text");
  });

  it("calls onCancelEdit when cancel button is clicked in edit mode", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const cancelButton = screen.getByLabelText("Cancel editing");
    fireEvent.click(cancelButton);

    expect(defaultProps.onCancelEdit).toHaveBeenCalled();
  });

  it("handles Enter key to save edit", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const input = screen.getByDisplayValue("Updated text");
    fireEvent.keyDown(input, { key: "Enter" });

    expect(defaultProps.onSaveEdit).toHaveBeenCalledWith("1", "Updated text");
  });

  it("handles Escape key to cancel edit", () => {
    render(
      <TodoItem {...defaultProps} isEditing={true} editText="Updated text" />
    );

    const input = screen.getByDisplayValue("Updated text");
    fireEvent.keyDown(input, { key: "Escape" });

    expect(defaultProps.onCancelEdit).toHaveBeenCalled();
  });
});
