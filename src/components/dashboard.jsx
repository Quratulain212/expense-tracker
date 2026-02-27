// src/components/Dashboard.jsx
import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import ExpenseForm from "./ExpenseForm";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("all"); // all / income / expense

  const fetchExpenses = () => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "expenses"),
      where("uid", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );
    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setExpenses(data);
    });
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((acc, e) => acc + e.amount, 0);
  const totalExpense = expenses
    .filter((e) => e.type === "expense")
    .reduce((acc, e) => acc + e.amount, 0);
  const balance = totalIncome - totalExpense;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      await deleteDoc(doc(db, "expenses", id));
    }
  };

  const filteredExpenses =
    filter === "all" ? expenses : expenses.filter((e) => e.type === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-100 dark:bg-green-800 p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Balance</h3>
          <p className="text-2xl font-bold">{balance}</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-800 p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Income</h3>
          <p className="text-2xl font-bold">{totalIncome}</p>
        </div>
        <div className="bg-red-100 dark:bg-red-800 p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Expense</h3>
          <p className="text-2xl font-bold">{totalExpense}</p>
        </div>
      </div>

      {/* Expense Form */}
      <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded shadow">
        <ExpenseForm fetchExpenses={fetchExpenses} />
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {["all", "income", "expense"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Transactions</h3>
        <ul className="space-y-2">
          {filteredExpenses.length === 0 && (
            <p className="text-center text-gray-500">No transactions yet</p>
          )}
          {filteredExpenses.map((e) => (
            <li
              key={e.id}
              className={`flex justify-between p-2 rounded items-center ${
                e.type === "income"
                  ? "bg-green-50 dark:bg-green-700"
                  : "bg-red-50 dark:bg-red-700"
              }`}
            >
              <div>
                <span className="font-semibold">{e.text}</span>{" "}
                <span className="text-sm text-gray-500 dark:text-gray-200">
                  ({e.category})
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-bold">{e.amount}</span>
                <button
                  onClick={() => handleDelete(e.id)}
                  className="px-2 py-0.5 rounded bg-red-500 hover:bg-red-600 text-white text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}