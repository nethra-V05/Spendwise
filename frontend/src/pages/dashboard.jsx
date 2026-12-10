import { Link } from "react-router-dom";

function Dashboard() {

  const transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

  const income = transactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="flex min-h-screen bg-gray-100">

      <div className="w-60 bg-white p-6 shadow">

        <h1 className="mb-8 text-2xl font-bold text-green-600">
          SpendWise
        </h1>

        <nav className="space-y-4">

          <Link to="/dashboard"
            className="block rounded bg-green-100 p-3">
            Dashboard
          </Link>

          <Link to="/transactions"
            className="block rounded p-3 hover:bg-gray-100">
            Transactions
          </Link>

          <Link to="/budgets"
            className="block rounded p-3 hover:bg-gray-100">
            Budget
          </Link>

        </nav>
      </div>

      <div className="flex-1 p-8">

        <h2 className="text-2xl font-bold">
          Dashboard
        </h2>

        <p className="text-gray-500 mb-8">
          Welcome back!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">
              Total Income
            </h3>

            <p className="mt-2 text-2xl font-bold text-green-600">
              ₹{income}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">
              Total Expenses
            </h3>

            <p className="mt-2 text-2xl font-bold text-red-500">
              ₹{expense}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">
              Balance
            </h3>

            <p className="mt-2 text-2xl font-bold text-blue-600">
              ₹{income - expense}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
