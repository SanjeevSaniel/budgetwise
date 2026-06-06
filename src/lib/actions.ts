"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import type { ApiResponse, Transaction } from "@/lib/types";

// Server Action: Add a transaction (used in forms — no fetch needed)
export async function addTransaction(
  formData: FormData
): Promise<ApiResponse<Transaction>> {
  const title = formData.get("title") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const type = formData.get("type") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const dateStr = formData.get("date") as string;

  if (!title || isNaN(amount) || !type || !category) {
    return { success: false, error: "Missing required fields" };
  }

  if (amount <= 0) {
    return { success: false, error: "Amount must be greater than 0" };
  }

  try {
    const transaction = await db.transaction.create({
      data: {
        title,
        amount,
        type,
        category,
        description: description || null,
        date: dateStr ? new Date(dateStr) : new Date(),
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/transactions");
    revalidatePath("/reports");

    return { success: true, data: transaction as unknown as Transaction, message: "Transaction added" };
  } catch (error) {
    console.error("addTransaction error:", error);
    return { success: false, error: "Failed to save transaction" };
  }
}

// Server Action: Delete a transaction
export async function deleteTransaction(
  id: string
): Promise<ApiResponse<null>> {
  if (!id) return { success: false, error: "ID is required" };

  try {
    await db.transaction.delete({ where: { id } });

    revalidatePath("/dashboard");
    revalidatePath("/transactions");
    revalidatePath("/reports");

    return { success: true, data: null, message: "Transaction deleted" };
  } catch (error) {
    console.error("deleteTransaction error:", error);
    return { success: false, error: "Failed to delete transaction" };
  }
}

// Server Action: Update a transaction
export async function updateTransaction(
  id: string,
  formData: FormData
): Promise<ApiResponse<Transaction>> {
  const title = formData.get("title") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const type = formData.get("type") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const dateStr = formData.get("date") as string;

  if (!title || isNaN(amount) || !type || !category) {
    return { success: false, error: "Missing required fields" };
  }

  try {
    const transaction = await db.transaction.update({
      where: { id },
      data: {
        title,
        amount,
        type,
        category,
        description: description || null,
        date: dateStr ? new Date(dateStr) : undefined,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/transactions");
    revalidatePath("/reports");

    return { success: true, data: transaction as unknown as Transaction, message: "Transaction updated" };
  } catch (error) {
    console.error("updateTransaction error:", error);
    return { success: false, error: "Failed to update transaction" };
  }
}
