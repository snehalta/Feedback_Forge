import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
    userType: "EMPLOYEE",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.text();

      if (res.ok) {
        alert("Registration successful! Please log in.");
        navigate("/");
      } else {
        alert("Registration failed: " + data);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    }
  };

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <div className="flex flex-grow">
        {/* Left Panel with image and overlay text */}
        <div className="w-1/2 hidden md:flex relative overflow-hidden">
          <img
            src="src/assets/login.JPG"
            alt="Feedback Illustration"
            className="w-full h-screen object-cover"
          />
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-white text-4xl font-bold text-center drop-shadow-lg">
            Create an Account at Feedback Forge
          </div>
        </div>

        {/* Right Panel with darker purple background */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-purple-300">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md bg-white px-8 py-12 rounded-xl shadow-lg border border-gray-200"
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
              Register
            </h2>

            <label className="block text-sm font-medium mb-1 text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="userName"
              required
              value={formData.userName}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter username"
            />

            <label className="block text-sm font-medium mb-1 text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter email"
            />

            <label className="block text-sm font-medium mb-1 text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter password"
            />

            <label className="block text-sm font-medium mb-1 text-gray-700">
              Role
            </label>
            <select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Admin</option>
              <option value="AUTHORITY">Authority</option>
            </select>

            <button
              type="submit"
              className="w-full bg-purple-800 text-white py-2 rounded-md hover:bg-purple-900 transition"
            >
              Register
            </button>

            <p className="mt-6 text-center text-sm text-gray-900">
              Already have an account?{" "}
              <a
                href="/"
                className="text-purple-800 hover:underline font-medium"
              >
                Login here
              </a>
            </p>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-600 py-4 bg-purple-100">
        © Tech Mahindra | Developed by Team SyncTech
      </footer>
    </div>
  );
}
  