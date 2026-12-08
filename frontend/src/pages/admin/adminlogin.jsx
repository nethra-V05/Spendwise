
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
          SpendWise
        </h1>

        <h2 className="text-xl font-semibold text-center mb-6">
          Admin Login
        </h2>

        <form onSubmit={handleLogin}>

          <input type="email" placeholder="Enter Admin Email"
            className="w-full border p-3 rounded-lg mb-4 outline-none focus:border-blue-600"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <input type="password" placeholder="Enter Password"
            className="w-full border p-3 rounded-lg mb-5 outline-none focus:border-blue-600"
            value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"  >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;
