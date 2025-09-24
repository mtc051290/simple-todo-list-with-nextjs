import { GET, POST } from "@/app/api/todos/route";
import { GET as GET_SINGLE, PATCH, DELETE } from "@/app/api/todos/[id]/route";
import { NextRequest } from "next/server";

// Mock the mockData module
jest.mock("@/lib/mockData", () => ({
  getTodos: jest.fn(),
  addTodo: jest.fn(),
  getTodo: jest.fn(),
  updateTodo: jest.fn(),
  deleteTodo: jest.fn(),
}));

import {
  getTodos,
  addTodo,
  getTodo,
  updateTodo,
  deleteTodo,
} from "@/lib/mockData";

const mockGetTodos = getTodos as jest.MockedFunction<typeof getTodos>;
const mockAddTodo = addTodo as jest.MockedFunction<typeof addTodo>;
const mockGetTodo = getTodo as jest.MockedFunction<typeof getTodo>;
const mockUpdateTodo = updateTodo as jest.MockedFunction<typeof updateTodo>;
const mockDeleteTodo = deleteTodo as jest.MockedFunction<typeof deleteTodo>;

describe("/api/todos", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET", () => {
    it("should return all todos successfully", async () => {
      const mockTodos = [
        {
          id: "1",
          text: "Test todo",
          completed: false,
          createdAt: "2023-01-01T00:00:00.000Z",
          updatedAt: "2023-01-01T00:00:00.000Z",
        },
      ];

      mockGetTodos.mockReturnValue(mockTodos);

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data).toEqual(mockTodos);
      expect(mockGetTodos).toHaveBeenCalledTimes(1);
    });

    it("should handle errors gracefully", async () => {
      mockGetTodos.mockImplementation(() => {
        throw new Error("Database error");
      });

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Failed to fetch todos");
    });
  });

  describe("POST", () => {
    it("should create a new todo successfully", async () => {
      const todoText = "New test todo";
      const request = new NextRequest("http://localhost/api/todos", {
        method: "POST",
        body: JSON.stringify({ text: todoText }),
        headers: { "Content-Type": "application/json" },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.text).toBe(todoText);
      expect(data.data.completed).toBe(false);
      expect(data.data.id).toBeDefined();
      expect(mockAddTodo).toHaveBeenCalledTimes(1);
    });

    it("should reject empty todo text", async () => {
      const request = new NextRequest("http://localhost/api/todos", {
        method: "POST",
        body: JSON.stringify({ text: "" }),
        headers: { "Content-Type": "application/json" },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Todo text is required");
      expect(mockAddTodo).not.toHaveBeenCalled();
    });

    it("should handle errors gracefully", async () => {
      const request = new NextRequest("http://localhost/api/todos", {
        method: "POST",
        body: JSON.stringify({ text: "Test todo" }),
        headers: { "Content-Type": "application/json" },
      });

      mockAddTodo.mockImplementation(() => {
        throw new Error("Database error");
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Failed to create todo");
    });
  });
});

describe("/api/todos/[id]", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET", () => {
    it("should return a specific todo successfully", async () => {
      const mockTodo = {
        id: "1",
        text: "Test todo",
        completed: false,
        createdAt: "2023-01-01T00:00:00.000Z",
        updatedAt: "2023-01-01T00:00:00.000Z",
      };

      mockGetTodo.mockReturnValue(mockTodo);

      const request = new NextRequest("http://localhost/api/todos/1");
      const response = await GET_SINGLE(request, { params: { id: "1" } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data).toEqual(mockTodo);
      expect(mockGetTodo).toHaveBeenCalledWith("1");
    });

    it("should return 404 for non-existent todo", async () => {
      mockGetTodo.mockReturnValue(null);

      const request = new NextRequest("http://localhost/api/todos/999");
      const response = await GET_SINGLE(request, { params: { id: "999" } });
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Todo not found");
    });
  });

  describe("PATCH", () => {
    it("should update a todo successfully", async () => {
      const mockUpdatedTodo = {
        id: "1",
        text: "Updated todo",
        completed: true,
        createdAt: "2023-01-01T00:00:00.000Z",
        updatedAt: "2023-01-01T00:00:00.000Z",
      };

      mockUpdateTodo.mockReturnValue(mockUpdatedTodo);

      const request = new NextRequest("http://localhost/api/todos/1", {
        method: "PATCH",
        body: JSON.stringify({ text: "Updated todo", completed: true }),
        headers: { "Content-Type": "application/json" },
      });

      const response = await PATCH(request, { params: { id: "1" } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data).toEqual(mockUpdatedTodo);
      expect(mockUpdateTodo).toHaveBeenCalledWith("1", {
        text: "Updated todo",
        completed: true,
        updatedAt: expect.any(String),
      });
    });

    it("should return 404 for non-existent todo", async () => {
      mockUpdateTodo.mockReturnValue(null);

      const request = new NextRequest("http://localhost/api/todos/999", {
        method: "PATCH",
        body: JSON.stringify({ text: "Updated todo" }),
        headers: { "Content-Type": "application/json" },
      });

      const response = await PATCH(request, { params: { id: "999" } });
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Todo not found");
    });
  });

  describe("DELETE", () => {
    it("should delete a todo successfully", async () => {
      mockDeleteTodo.mockReturnValue(true);

      const request = new NextRequest("http://localhost/api/todos/1", {
        method: "DELETE",
      });

      const response = await DELETE(request, { params: { id: "1" } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data).toEqual({ id: "1" });
      expect(mockDeleteTodo).toHaveBeenCalledWith("1");
    });

    it("should return 404 for non-existent todo", async () => {
      mockDeleteTodo.mockReturnValue(false);

      const request = new NextRequest("http://localhost/api/todos/999", {
        method: "DELETE",
      });

      const response = await DELETE(request, { params: { id: "999" } });
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.success).toBe(false);
      expect(data.message).toBe("Todo not found");
    });
  });
});
