import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { Budget, Transaction } from "../types";
import { auth, db } from "./firebase";

interface SaveTransactionParams {
  isExpense: boolean;
  amount: number;
  category?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
}

interface UpdateBudgetParams {
  isExpense: boolean;
  amount: number;
  category?: string;
  description?: string;
}

// Save Transaction
export const saveTransaction = async ({
  isExpense,
  amount,
  category,
  description,
  startDate,
  endDate,
}: SaveTransactionParams): Promise<string> => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  const data: Record<string, any> = {
    user_id: user.uid,
    amount: parseFloat(amount.toString()),
    isExpense,
    description: description || "",
    created_at: serverTimestamp(),
  };

  if (category) data.category = category;
  if (startDate) data.startDate = Timestamp.fromDate(startDate);
  if (endDate) data.endDate = Timestamp.fromDate(endDate);

  const docRef = await addDoc(collection(db, "transactions"), data);
  return docRef.id;
};

// Update Budget
export const updateBudget = async ({
  isExpense,
  amount,
  category = "General",
  description = "",
}: UpdateBudgetParams): Promise<void> => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  const budgetRef = doc(db, "budgets", user.uid);

  await runTransaction(db, async (transaction) => {
    const budgetDoc = await transaction.get(budgetRef);

    if (!budgetDoc.exists()) {
      // Create new budget
      transaction.set(budgetRef, {
        user_id: user.uid,
        budget_base: isExpense ? 0 : parseFloat(amount.toString()),
        expenses: isExpense ? parseFloat(amount.toString()) : 0,
        current_bal: isExpense
          ? -parseFloat(amount.toString())
          : parseFloat(amount.toString()),
        created_at: serverTimestamp(),
      });
    } else {
      // Update existing budget
      const data = budgetDoc.data();
      const budgetBase =
        (data.budget_base || 0) +
        (isExpense ? 0 : parseFloat(amount.toString()));
      const expenses =
        (data.expenses || 0) + (isExpense ? parseFloat(amount.toString()) : 0);
      const currentBal =
        (data.current_bal || 0) +
        (isExpense
          ? -parseFloat(amount.toString())
          : parseFloat(amount.toString()));

      transaction.update(budgetRef, {
        budget_base: budgetBase,
        expenses: expenses,
        current_bal: currentBal,
      });
    }
  });

  // Log transaction in subcollection
  await addDoc(collection(db, "budgets", user.uid, "transactions"), {
    user_id: user.uid,
    amount: isExpense
      ? -parseFloat(amount.toString())
      : parseFloat(amount.toString()),
    category,
    description,
    date: serverTimestamp(),
  });
};

// Get Budget
export const getBudget = async (): Promise<Budget | null> => {
  const user = auth.currentUser;
  if (!user) return null;

  const budgetDoc = await getDoc(doc(db, "budgets", user.uid));
  if (!budgetDoc.exists()) return null;

  const data = budgetDoc.data();
  return {
    id: budgetDoc.id,
    user_id: data.user_id,
    budget_base: data.budget_base,
    expenses: data.expenses,
    current_bal: data.current_bal,
    savings_target: data.savings_target,
    created_at: data.created_at?.toDate(),
    period_start: data.period_start?.toDate(),
    period_end: data.period_end?.toDate(),
  } as Budget;
};

// Get Transactions
export const getTransactions = async (
  limitCount: number = 50
): Promise<Transaction[]> => {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(
    collection(db, "transactions"),
    where("user_id", "==", user.uid),
    orderBy("created_at", "desc"),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      user_id: data.user_id,
      amount: data.amount,
      category: data.category || "General",
      description: data.description,
      isExpense: data.isExpense,
      created_at: data.created_at?.toDate() || new Date(),
      startDate: data.startDate?.toDate(),
      endDate: data.endDate?.toDate(),
    } as Transaction;
  });
};

// Update Savings Target
export const updateSavingsTarget = async (target: number): Promise<void> => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  await setDoc(
    doc(db, "budgets", user.uid),
    {
      savings_target: target,
    },
    { merge: true }
  );
};
