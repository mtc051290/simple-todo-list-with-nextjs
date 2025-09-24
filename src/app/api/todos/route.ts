import { NextRequest, NextResponse } from "next/server";
import { Todo, CreateTodoRequest, ApiResponse } from "@/types/todo";
import { getTodos, addTodo, getTodosByOwner } from "@/lib/mockData";

// GET /api/todos or /api/todos/owner/:owner - Fetch todos
export async function GET(
  request: NextRequest,
  context?: { params?: { owner?: string } }
): Promise<NextResponse<ApiResponse<Todo[]>>> {
  try {
    const owner = context?.params?.owner;
    if (owner) {
      const todos = getTodosByOwner(owner);
      return NextResponse.json({
        data: todos,
        success: true,
      });
    } else {
      return NextResponse.json({
        data: getTodos(),
        success: true,
      });
    }
  } catch {
    return NextResponse.json(
      {
        data: [],
        success: false,
        message: "Failed to fetch todos",
      },
      { status: 500 }
    );
  }
}

// POST /api/todos - Create a new todo
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Todo>>> {
  try {
    const body: CreateTodoRequest = await request.json();

    if (!body.text || body.text.trim() === "") {
      return NextResponse.json(
        {
          data: {} as Todo,
          success: false,
          message: "Todo text is required",
        },
        { status: 400 }
      );
    }

    const newTodo: Todo = {
      id: Math.random().toString(36).substring(7),
      text: body.text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      owner: body.owner || "default-owner",
    };

    addTodo(newTodo);

    return NextResponse.json({
      data: newTodo,
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        data: {} as Todo,
        success: false,
        message: "Failed to create todo",
      },
      { status: 500 }
    );
  }
}
