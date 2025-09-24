import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddTodo from "@/components/AddTodo";

const defaultProps = {
  onAdd: jest.fn(),
  isLoading: false,
};

describe("AddTodo", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders input field with placeholder", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    expect(input).toBeInTheDocument();
  });

  it("renders add button", () => {
    render(<AddTodo {...defaultProps} />);

    const button = screen.getByLabelText("Add todo");
    expect(button).toBeInTheDocument();
  });

  it("updates input value when typing", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText(
      "Add a new todo..."
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "New todo" } });

    expect(input.value).toBe("New todo");
  });

  it("calls onAdd when form is submitted with valid text", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    const button = screen.getByLabelText("Add todo");

    fireEvent.change(input, { target: { value: "New todo" } });
    fireEvent.click(button);

    expect(defaultProps.onAdd).toHaveBeenCalledWith("New todo");
  });

  it("clears input after successful submission", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText(
      "Add a new todo..."
    ) as HTMLInputElement;
    const button = screen.getByLabelText("Add todo");

    fireEvent.change(input, { target: { value: "New todo" } });
    fireEvent.click(button);

    expect(input.value).toBe("");
  });

  it("does not call onAdd with empty or whitespace-only text", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    const button = screen.getByLabelText("Add todo");

    // Test empty string
    fireEvent.change(input, { target: { value: "" } });
    fireEvent.click(button);
    expect(defaultProps.onAdd).not.toHaveBeenCalled();

    // Test whitespace only
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(button);
    expect(defaultProps.onAdd).not.toHaveBeenCalled();
  });

  it("trims whitespace from input text before calling onAdd", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    const button = screen.getByLabelText("Add todo");

    fireEvent.change(input, { target: { value: "  New todo  " } });
    fireEvent.click(button);

    expect(defaultProps.onAdd).toHaveBeenCalledWith("New todo");
  });

  it("handles Enter key submission", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");

    fireEvent.change(input, { target: { value: "New todo" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(defaultProps.onAdd).toHaveBeenCalledWith("New todo");
  });

  it("does not submit on Shift+Enter", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");

    fireEvent.change(input, { target: { value: "New todo" } });
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });

    expect(defaultProps.onAdd).not.toHaveBeenCalled();
  });

  it("disables input and button when loading", () => {
    render(<AddTodo {...defaultProps} isLoading={true} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    const button = screen.getByLabelText("Add todo");

    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
  });

  it("shows loading spinner when loading", () => {
    render(<AddTodo {...defaultProps} isLoading={true} />);

    const spinner = screen.getByRole("button").querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("disables button when input is empty", () => {
    render(<AddTodo {...defaultProps} />);

    const button = screen.getByLabelText("Add todo");
    expect(button).toBeDisabled();
  });

  it("enables button when input has text", () => {
    render(<AddTodo {...defaultProps} />);

    const input = screen.getByPlaceholderText("Add a new todo...");
    const button = screen.getByLabelText("Add todo");

    fireEvent.change(input, { target: { value: "New todo" } });
    expect(button).not.toBeDisabled();
  });
});
