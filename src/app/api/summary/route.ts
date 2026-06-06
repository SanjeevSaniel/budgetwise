import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ApiResponse, DashboardStats } from "@/lib/types";

// GET /api/summary — aggregate stats (used for ISR reports page)
export async function GET() {
  try {
    const transactions = await db.transaction.findMany({
      select: { amount: true, type: true },
    });

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const stats: DashboardStats = {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      transactionCount: transactions.length,
    };

    return NextResponse.json<ApiResponse<DashboardStats>>({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("GET /api/summary error:", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Failed to fetch summary" },
      { status: 500 }
    );
  }
}
