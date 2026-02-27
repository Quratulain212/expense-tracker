// src/components/ExpenseList.jsx
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useState } from "react";

const ExpenseList = ({ expenses }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "expenses", id));
  };

  return (
    <ul>
      {expenses.map((exp) => (
        <li key={exp.id}>
          {editingId === exp.id ? (
            <>
              <input value={editText} onChange={(e) => setEditText(e.target.value)} />
              <input value={editAmount} onChange={(e) => setEditAmount(e.target.value)} />
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              {exp.text}: {exp.amount} ({exp.category})
              <button onClick={() => setEditingId(exp.id)}>Edit</button>
              <button onClick={() => handleDelete(exp.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ExpenseList;