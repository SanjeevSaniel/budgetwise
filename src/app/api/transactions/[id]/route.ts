import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ApiResponse, Transaction } from "@/lib/types";

// GET /api/transactions/:id
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const transaction = await db.transaction.findUnique({ where: { id } });

    if (!transaction) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<Transaction>>({
      success: true,
      data: transaction as unknown as Transaction,
    });
  } catch (error) {
    console.error("GET /api/transactions/[id] error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to fetch transaction" },
      { status: 500 }
    );
  }
}

// PUT /api/transactions/:id — full update
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, amount, type, category, description, date } = body;

    if (!title || amount === undefined || !type || !category) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (typeof amount !== "number" || amount <= 0) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Amount must be a positive number" },
        { status: 400 }
      );
    }

    const existing = await db.transaction.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    const transaction = await db.transaction.update({
      where: { id },
      data: { title, amount, type, category, description: description ?? null, date: date ? new Date(date) : existing.date },
    });

    return NextResponse.json<ApiResponse<Transaction>>({
      success: true,
      data: transaction as unknown as Transaction,
      message: "Transaction updated",
    });
  } catch (error) {
    console.error("PUT /api/transactions/[id] error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to update transaction" },
      { status: 500 }
    );
  }
}

// PATCH /api/transactions/:id — partial update
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const existing = await db.transaction.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    const transaction = await db.transaction.update({
      where: { id },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.amount !== undefined && { amount: body.amount }),
        ...(body.type !== undefined && { type: body.type }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.date !== undefined && { date: new Date(body.date) }),
      },
    });

    return NextResponse.json<ApiResponse<Transaction>>({
      success: true,
      data: transaction as unknown as Transaction,
      message: "Transaction patched",
    });
  } catch (error) {
    console.error("PATCH /api/transactions/[id] error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to patch transaction" },
      { status: 500 }
    );
  }
}

// DELETE /api/transactions/:id
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await db.transaction.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    await db.transaction.delete({ where: { id } });

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      data: null,
      message: "Transaction deleted",
    });
  } catch (error) {
    console.error("DELETE /api/transactions/[id] error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to delete transaction" },
      { status: 500 }
    );
  }
}
