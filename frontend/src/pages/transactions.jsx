import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Transactions() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || []);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
      date
    };

    const updated = [...transactions, newTransaction];

    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));

    alert("Transaction added successfully!");

    navigate("/dashboard");
  };

  const deleteTransaction = (id) => {
    const updated = transactions.filter(item => item.id !== id);

    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        SpendWise - Transactions
      </h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-lg mx-auto">

        <h2 className="text-xl font-bold mb-4">
          Add Transaction
        </h2>

        <form onSubmit={addTransaction} className="flex flex-col gap-4">

          <input type="text" placeholder="Title"onChange={(e) => setTitle(e.target.value)}className="border p-3 rounded"required/>

          <input type="number"placeholder="Amount"onChange={(e) => setAmount(e.target.value)} className="border p-3 rounded"required/>

          <select onChange={(e) => setType(e.target.value)}className="border p-3 rounded">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select onChange={(e) => setCategory(e.target.value)}className="border p-3 rounded"required>
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Education">Education</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Bills">Bills</option>
            <option value="Salary">Salary</option>
            <option value="Others">Others</option>
          </select>

          <input type="date" onChange={(e) => setDate(e.target.value)}className="border p-3 rounded"required/>

          <button type="submit"className="bg-blue-500 text-white p-3 rounded hover:bg-green-600">
            Add Transaction
          </button>

        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-8">

        <h2 className="text-xl font-bold mb-4">
          Transaction History
        </h2>

        {transactions.map(item => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b p-3" >
            <div>
              <p className="font-bold">{item.title}</p>
              <p className="text-gray-500 text-sm">
                {item.category} - {item.date}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p className={item.type === "income" ? "text-green-600" : "text-red-500"}>
                ₹{item.amount}
              </p>

              <button onClick={() => deleteTransaction(item.id)}className="bg-red-500 text-white px-3 py-1 rounded" >
                Delete
              </button>
            </div>
          </div>
        ))}

        {transactions.length === 0 && (
          <p className="text-gray-500">No transactions yet.</p>
        )}

      </div>
    </div>
  );
}

export default Transactions;
