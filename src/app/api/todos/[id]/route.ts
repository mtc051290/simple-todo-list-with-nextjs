import { NextRequest, NextResponse } from "next/server";
import { Todo, UpdateTodoRequest, ApiResponse } from "@/types/todo";
import { getTodo, updateTodo, deleteTodo } from "@/lib/mockData";

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/todos/[id] - Get a specific todo
export async function GET(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<Todo | null>>> {
  try {
    const todo = getTodo(params.id);

    if (!todo) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: "Todo not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      data: todo,
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        data: null,
        success: false,
        message: "Failed to fetch todo",
      },
      { status: 500 }
    );
  }
}

// PATCH /api/todos/[id] - Update a todo
export async function PATCH(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<Todo | null>>> {
  try {
    const body: UpdateTodoRequest = await request.json();

    const updatedTodo = updateTodo(params.id, {
      text: body.text,
      completed: body.completed,
      updatedAt: new Date().toISOString(),
      owner: body.owner,
    });

    if (!updatedTodo) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: "Todo not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      data: updatedTodo,
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        data: null,
        success: false,
        message: "Failed to update todo",
      },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/[id] - Delete a todo
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<{ id: string } | null>>> {
  try {
    const deleted = deleteTodo(params.id);

    if (!deleted) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: "Todo not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      data: { id: params.id },
      success: true,
    });
  } catch {
    return NextResponse.json(
      {
        data: null,
        success: false,
        message: "Failed to delete todo",
      },
      { status: 500 }
    );
  }
}
