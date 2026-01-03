import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const inferDepartmentFromUser = (userName) => {
    const map = {
      gymauth: "gym",
      canteenauth: "canteen",
      transportauth: "transport",
      medicalauth: "medical",
      hospitalityauth: "hospitality",
    };
    return map[userName.toLowerCase()] || "unknown";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        const { userType, department, userName } = result;
        const dept = department || inferDepartmentFromUser(userName);

        // 🔐 Store login session in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({ userType, department: dept, userName })
        );

        // 🧭 Navigate to appropriate dashboard
        if (userType?.toUpperCase() === "AUTHORITY") {
          navigate(`/authority-dashboard/${dept.toLowerCase()}`);
        } else if (userType?.toUpperCase() === "ADMIN") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      } else {
        alert("Login failed: " + result);
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex min-h-screen overflow-hidden">
      {/* Left Panel with image and overlay text */}
      <div className="w-1/2 hidden md:flex relative overflow-hidden">
        <img
          src="src/assets/login.JPG"
          alt="Feedback Illustration"
          className="w-full h-screen object-cover"
        />
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-white text-4xl font-bold text-center drop-shadow-lg">
          Welcome to Feedback Forge
        </div>
      </div>

      {/* Right Panel with form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-purple-200">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white px-8 py-12 rounded-xl shadow-lg border border-gray-200"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
            Sign In
          </h2>

          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            name="username"
            required
            value={formData.username}
            onChange={handleChange}
            className="w-full mb-5 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your username"
          />

          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            className="w-full bg-purple-800 text-white font-semibold py-2 rounded-md hover:bg-purple-900 transition"
          >
            Login
          </button>

          <p className="mt-6 text-center text-sm text-gray-900">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-purple-800 hover:underline font-medium"
            >
              Register here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}