import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-60 bg-white p-6 shadow">

        <h1 className="mb-8 text-2xl font-bold text-green-600">
          SpendWise
        </h1>

        <nav className="space-y-4">
          <Link to="/dashboard" className="block rounded bg-green-100 p-3">
            Dashboard
          </Link>

          <Link to="/transactions" className="block p-3 hover:bg-gray-100 rounded">
            Transactions
          </Link>

          <Link to="/budgets" className="block p-3 hover:bg-gray-100 rounded">
            Budget
          </Link>

          <Link to="/reports" className="block p-3 hover:bg-gray-100 rounded">
            Reports
          </Link>
        </nav>

      </div>

      {/* Main Dashboard */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="mb-8 flex justify-between">
          <div>
            <h2 className="text-2xl font-bold">Dashboard</h2>
            <p className="text-gray-500">Welcome back!</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Total Income</h3>
            <p className="mt-2 text-2xl font-bold text-green-600">
              ₹25,000
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Total Expenses</h3>
            <p className="mt-2 text-2xl font-bold text-red-500">
              ₹10,000
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-gray-500">Balance</h3>
            <p className="mt-2 text-2xl font-bold text-blue-600">
              ₹15,000
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;