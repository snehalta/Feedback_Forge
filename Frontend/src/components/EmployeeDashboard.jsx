import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const services = ['Gym', 'Canteen', 'Medical', 'Transport', 'Hospitality'];

const icons = {
  Gym: '💪',
  Canteen: '🍽️',
  Medical: '🩺',
  Transport: '🚌',
  Hospitality: '🧹',
};

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  // 🛡️ Access Guard + Logout Sync
 useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user")); // switched from sessionStorage
  if (!user || user.userType?.toUpperCase() !== "EMPLOYEE") {
    navigate("/"); // clearer redirection
    return;
  }

  const syncLogout = (e) => {
    if (e.key === "logout-event") {
      localStorage.removeItem("user"); // also remove user data
      navigate("/");
    }
  };

  window.addEventListener("storage", syncLogout);
  return () => window.removeEventListener("storage", syncLogout);
}, [navigate]);

const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.setItem("logout-event", Date.now());
  navigate("/");
};
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-purple-900 w-full fixed top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="text-white text-xl font-semibold tracking-wide">
            Feedback Forge
          </div>
          <button
            onClick={handleLogout}
            className="bg-white text-[#00295B] font-medium px-3 py-1 rounded-lg hover:bg-gray-200"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-20 flex-grow bg-gradient-to-r from-blue-50 via-white to-pink-50 flex flex-col items-center px-4 py-8 font-sans">
        <h1 className="text-4xl font-bold text-[#00295B] mb-10">
          Give Your Feedback
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(`/feedback/${service.toLowerCase()}`)}
              className="group bg-white rounded-lg shadow-sm p-5 border border-gray-200 transition-all transform hover:scale-105 hover:bg-red-50 hover:shadow-md cursor-pointer"
            >
              <div className="flex items-center justify-center w-12 h-12 mx-auto text-3xl bg-gray-100 rounded-full group-hover:scale-110 transition-transform">
                {icons[service]}
              </div>
              <h2 className="text-xl font-semibold text-[#00295B] mt-3 mb-2 text-center">
                {service}
              </h2>
              <p className="text-gray-600 text-sm mb-4 text-center">
                Share your experience with our {service.toLowerCase()} service.
              </p>
              <button
                className="bg-[#00295B] text-white py-1.5 px-4 text-sm rounded bg-purple-950 transition-colors mx-auto block"
              >
                Give Feedback
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-purple-950 text-white text-sm text-center py-3 w-full">
        © Tech Mahindra | Developed by Team Syntech
      </footer>
    </div>
  );
};

export default EmployeeDashboard;