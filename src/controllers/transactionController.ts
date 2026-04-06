import { Request, Response } from "express";
import Transaction from "../models/Transaction";
import { transactionSchema } from "../utils/validation";

// Add Transaction
export const addTransaction = async (req: Request, res: Response) => {
  try {
    // Validate input
    const parsed = transactionSchema.parse(req.body);

    const transaction = await Transaction.create({
      ...parsed,
      user: (req as any).user.id,
    });

    res.status(201).json(transaction);

  } catch (error: any) {
    // Validation errors → 400
    res.status(400).json({
      message: error.errors || error.message,
    });
  }
};

// Get Transactions (with filtering)
export const getTransactions = async (req: Request, res: Response) => {
  try {
    const { type, category, startDate, endDate, page, limit } = req.query;

    let filter: any = {
      user: (req as any).user.id,
    };

    // Filter by type
    if (type) filter.type = type;

    // Filter by category
    if (category) filter.category = category;

    // Filter by date range
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string),
      };
    }

    // Pagination
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const transactions = await Transaction.find(filter)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .sort({ date: -1 });

    res.status(200).json(transactions);

  } catch (error: any) {
    throw new Error(error.message || "Error fetching transactions");
  }
};

// Summary (income, expense, balance)
export const getSummary = async (req: Request, res: Response) => {
  try {
    const data = await Transaction.find({
      user: (req as any).user.id,
    });

    let income = 0;
    let expense = 0;

    data.forEach((t) => {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;
    });

    res.json({
      income,
      expense,
      balance: income - expense,
    });

  } catch (error: any) {
    throw new Error(error.message || "Error fetching summary");
  }
};

// Update Transaction
export const updateTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const updated = await Transaction.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json(updated);

  } catch (error: any) {
    throw new Error(error.message || "Error updating transaction");
  }
};

// Delete Transaction
export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await Transaction.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (error: any) {
    throw new Error(error.message || "Error deleting transaction");
  }
};

// Analytics (category breakdown)
export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const data = await Transaction.find({
      user: (req as any).user.id,
    });

    let totalIncome = 0;
    let totalExpense = 0;
    const byCategory: any = {};

    data.forEach((t) => {
      if (t.type === "income") totalIncome += t.amount;
      else totalExpense += t.amount;

      if (t.type === "expense") {
        byCategory[t.category] =
          (byCategory[t.category] || 0) + t.amount;
      }
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      byCategory,
    });

  } catch (error: any) {
    throw new Error(error.message || "Error fetching analytics");
  }
};