import React, { useState } from "react";

function Budget() {
  const [budgets, setBudgets] = useState(
    JSON.parse(localStorage.getItem("budgets")) || []
  );

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");

  const transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

  const addBudget = (e) => {
    e.preventDefault();

    const newBudget = {
      id: Date.now(),
      category,
      amount: Number(amount),
      month
    };

    const updated = [...budgets, newBudget];

    setBudgets(updated);
    localStorage.setItem("budgets", JSON.stringify(updated));

    setCategory("");
    setAmount("");
    setMonth("");

    alert("Budget created successfully!");
  };

  const getSpent = (budget) => {
    return transactions
      .filter(item =>
        item.type === "expense" &&
        item.category === budget.category &&
        item.date?.slice(0, 7) === budget.month
      )
      .reduce((sum, item) => sum + Number(item.amount), 0);
  };

  const deleteBudget = (id) => {
    const updated = budgets.filter(item => item.id !== id);

    setBudgets(updated);
    localStorage.setItem("budgets", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Budget Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-md mx-auto">

        <h2 className="text-xl font-bold mb-4 text-center">
          Create Budget
        </h2>

        <form onSubmit={addBudget} className="flex flex-col gap-4">

          <select onChange={(e) => setCategory(e.target.value)} className="border p-3 rounded"required>
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Education">Education</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Bills">Bills</option>
            <option value="Others">Others</option>
          </select>

          <input type="number" placeholder="Enter budget amount"onChange={(e) => setAmount(e.target.value)}className="border p-3 rounded"required />

          <input type="month" onChange={(e) => setMonth(e.target.value)}className="border p-3 rounded"required/>

          <button type="submit"className="bg-blue-500 text-white p-3 rounded hover:bg-green-600" >
            Create Budget
          </button>

        </form>
      </div>

      <div className="mt-8">

        <h2 className="text-xl font-bold mb-4">
          Your Budgets
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {budgets.map(budget => {
            const spent = getSpent(budget);
            const remaining = budget.amount - spent;
            const percentage = Math.min(
              (spent / budget.amount) * 100,
              100
            );

            return (
              <div key={budget.id} className="bg-white p-6 rounded-xl shadow">

                <h3 className="text-xl font-bold">
                  {budget.category}
                </h3>

                <p className="text-gray-500">
                  Month: {budget.month}
                </p>

                <p className="mt-3">
                  Budget: ₹{budget.amount}
                </p>

                <p className="text-red-500">
                  Spent: ₹{spent}
                </p>

                <p className="text-green-600 font-bold">
                  Remaining: ₹{remaining}
                </p>

                <div className="bg-gray-200 h-3 rounded-full mt-3">
                  <div
                    className={`h-3 rounded-full ${
                      spent > budget.amount
                        ? "bg-red-500"
                        : "bg-green-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                {remaining < 0 && (
                  <p className="text-red-600 mt-2">
                    Budget exceeded!
                  </p>
                )}

                <button onClick={() => deleteBudget(budget.id)}className="bg-red-500 text-white px-4 py-2 rounded mt-4">
                  Delete
                </button>

              </div>
            );
          })}

        </div>

        {budgets.length === 0 && (
          <p className="text-gray-500">
            No budgets created yet.
          </p>
        )}

      </div>
    </div>
  );
}

export default Budget;
