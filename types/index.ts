export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface Budget {
  id: string;
  user_id: string;
  budget_base: number;
  expenses: number;
  current_bal: number;
  savings_target?: number;
  period_start?: Date;
  period_end?: Date;
  created_at: Date;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  category: string;
  description: string;
  isExpense: boolean;
  created_at: Date;
  startDate?: Date;
  endDate?: Date;
}

export interface CategorySummary {
  id: string;
  name: string;
  total: number;
}

export interface SpendingData {
  id: string;
  date: Date;
  total: number;
}

export type TimeRange = "daily" | "weekly" | "monthly";

export const CATEGORIES = [
  "Utilities",
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Health",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];
