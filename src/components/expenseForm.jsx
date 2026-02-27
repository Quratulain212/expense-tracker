// src/components/ExpenseForm.jsx
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function ExpenseForm({ fetchExpenses }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text || !amount || !category) {
      setError("Please fill all fields");
      return;
    }
    if (!auth.currentUser) {
      setError("User not logged in");
      return;
    }
    try {
      await addDoc(collection(db, "expenses"), {
        uid: auth.currentUser.uid,
        text,
        amount: parseFloat(amount),
        type,
        category,
        createdAt: serverTimestamp(),
      });
      setText("");
      setAmount("");
      setType("income");
      setCategory("");
      setError("");
      fetchExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form
      onSubmit={handleAdd}
      className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end"
    >
      <input
        type="text"
        placeholder="Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      >
        <option value="">Select Category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Salary">Salary</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
      >
        Add
      </button>
      {error && <p className="col-span-4 text-red-500">{error}</p>}
    </form>
  );
}