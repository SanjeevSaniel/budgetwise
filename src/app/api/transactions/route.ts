import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ApiResponse, Transaction } from "@/lib/types";

// GET /api/transactions — list all transactions with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit") ?? "50");

    const transactions = await db.transaction.findMany({
      where: {
        ...(type && { type }),
        ...(category && { category }),
      },
      orderBy: { date: "desc" },
      take: limit,
    });

    const response: ApiResponse<Transaction[]> = {
      success: true,
      data: transactions as unknown as Transaction[],
    };
    return NextResponse.json(response);
  } catch (error) {
    console.error("GET /api/transactions error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}

// POST /api/transactions — create a new transaction
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, amount, type, category, description, date } = body;

    if (!title || amount === undefined || !type || !category) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Missing required fields: title, amount, type, category" },
        { status: 400 }
      );
    }

    if (typeof amount !== "number" || amount <= 0) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Amount must be a positive number" },
        { status: 400 }
      );
    }

    if (!["income", "expense"].includes(type)) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Type must be 'income' or 'expense'" },
        { status: 400 }
      );
    }

    const transaction = await db.transaction.create({
      data: {
        title,
        amount,
        type,
        category,
        description: description ?? null,
        date: date ? new Date(date) : new Date(),
      },
    });

    const response: ApiResponse<Transaction> = {
      success: true,
      data: transaction as unknown as Transaction,
      message: "Transaction created successfully",
    };
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("POST /api/transactions error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}
