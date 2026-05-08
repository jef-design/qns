import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function SuperAdminDashBoard() {
  const [companyName, setCompanyName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const registerCompany = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!companyName || !username || !password) {
      alert("Complete all fields");
      return;
    }

    try {
      await addDoc(collection(db, "users"), {
        companyName,
        username,
        password,

        role: "admin",

        // unique company id
        companyId: crypto.randomUUID(),

        createdAt: Date.now(),
      });

      alert("Company account created!");

      setCompanyName("");
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login"; // or navigate if gamit react-router
  };
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="py-2">
        <button
          onClick={logout}
          className="border border-red-400 text-red-400 px-4 py-1 uppercase cursor-pointer rounded-lg"
        >
          Logout
        </button>
      </div>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Queue
          </h1>

          <p className="text-gray-500 mt-2">
            Register New Company
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={registerCompany}
          className="space-y-5"
        >
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>

            <input
              type="text"
              placeholder="Enter company name"
              value={companyName}
              onChange={(e) =>
                setCompanyName(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-xl"
          >
            Create Company Account
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Queue Management System
        </p>
      </div>
    </div>
  );
}