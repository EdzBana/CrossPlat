import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../services/firebase";
import { Transaction } from "../types";

interface UseTransactionsReturn {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
}

export function useTransactions(limitCount: number = 5): UseTransactionsReturn {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "transactions"),
      where("user_id", "==", user.uid),
      orderBy("created_at", "desc"),
      limit(limitCount)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const txns = snapshot.docs.map((doc) => {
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
        setTransactions(txns);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [limitCount]);

  return { transactions, loading, error };
}
