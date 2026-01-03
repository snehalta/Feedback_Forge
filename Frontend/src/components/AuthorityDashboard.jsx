import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthorityDashboard = ({ department }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🛡️ Access Guard + Logout Sync
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")); // 🔄 switched to localStorage
    if (!user || user.userType?.toUpperCase() !== "AUTHORITY") {
      navigate("/");
      return;
    }

    const syncLogout = (e) => {
      if (e.key === "logout-event") {
        localStorage.removeItem("user");
        navigate("/");
      }
    };

    window.addEventListener("storage", syncLogout);
    return () => window.removeEventListener("storage", syncLogout);
  }, [navigate]);

  // 🛰️ Fetch Feedback Data
  useEffect(() => {
    if (!department) return;

    const fetchRequests = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8080/api/feedback/department/${department}`
        );
        setRequests(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to fetch feedback:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [department]);

  // ✅ Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.setItem("logout-event", Date.now());
    navigate("/");
  };

  // 📛 Department Title Mapping
  const getDisplayTitle = (dept) => {
    const map = {
      gym: 'Gym Authority',
      medical: 'Medical Authority',
      canteen: 'Canteen Authority',
      transport: 'Transport Authority',
      hospitality: 'Hospitality Authority',
    };
    return map[dept?.toLowerCase()] || 'Authority Dashboard';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-[#001f2b] text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold tracking-wide">
          {getDisplayTitle(department)}
        </h1>
        <button
          onClick={handleLogout}
          className="bg-white text-blue-700 px-4 py-2 rounded-md hover:bg-gray-200 font-semibold"
        >
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <div className="p-8">
        {loading ? (
          <p className="text-center text-gray-500 text-lg">Loading...</p>
        ) : requests.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No feedback available for <strong>{department}</strong>.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {requests.map((feedback) => (
              <div
                key={feedback.feedbackId}
                className={`rounded-xl border p-6 flex flex-col justify-between h-[320px] transform transition duration-300 hover:scale-[1.03] ${
                  feedback.status === 'RESOLVED'
                    ? 'bg-gray-100 border-gray-300'
                    : 'bg-white shadow-sm hover:shadow-xl'
                }`}
              >
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-md font-bold text-blue-800">
                    Feedback #{feedback.feedbackId}
                  </h2>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-bold ${
                      feedback.status === 'RESOLVED'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {feedback.status.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* Feedback Info */}
                <div className="flex-1 space-y-2 mb-4">
                  <p className="text-sm font-semibold text-gray-600">
                    Type: <span className="font-normal">{feedback.feedbackType || '—'}</span>
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {feedback.description}
                  </p>
                  {feedback.resolvedAt && (
                    <p className="text-xs text-gray-500">
                      <strong>Resolved At:</strong>{' '}
                      {new Date(feedback.resolvedAt).toLocaleString()}
                    </p>
                  )}
                </div>

                {/* Footer Action */}
                <div className="mt-auto text-center">
                  {feedback.status !== 'RESOLVED' ? (
                    <button
                      onClick={() => handleResolve(feedback.feedbackId)}
                      className="w-full bg-[#001f2b] text-white text-sm font-semibold py-2 rounded-md hover:bg-blue-700 transition"
                    >
                      Mark as Resolved
                    </button>
                  ) : (
                    <p className="text-sm font-semibold text-green-700 py-2">Resolved</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthorityDashboard;