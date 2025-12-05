import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from "../services/firebase";
import { Budget } from "../types";

interface UseBudgetReturn {
  budget: Budget | null;
  loading: boolean;
  error: string | null;
}

export function useBudget(): UseBudgetReturn {
  const [budget, setBudget] = useState<Budget | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    // Real-time listener
    const unsubscribe = onSnapshot(
      doc(db, "budgets", user.uid),
      (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setBudget({
            id: doc.id,
            user_id: data.user_id,
            budget_base: data.budget_base,
            expenses: data.expenses,
            current_bal: data.current_bal,
            savings_target: data.savings_target,
            created_at: data.created_at?.toDate(),
            period_start: data.period_start?.toDate(),
            period_end: data.period_end?.toDate(),
          } as Budget);
        } else {
          setBudget(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { budget, loading, error };
}
