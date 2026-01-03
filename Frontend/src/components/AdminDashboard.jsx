import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


Chart.register(ArcElement, Tooltip, Legend);


const PAGE_SIZE = 8;

const DepartmentDonut = ({ category, open, inProgress, completed }) => {
  const data = {
    labels: ['Open', 'In Progress', 'Completed'],
    datasets: [
      {
        data: [open || 0, inProgress || 0, completed || 0],
        backgroundColor: ['#eb2828ff', '#f3e527ff', '#5feb31ff'],
        borderWidth: 1,
      },
    ],
  };
  const options = {
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          color: '#4B5563',
          font: { size: 12 },
        },
        position: 'bottom',
      },
    },
  };

  return (
    <div className="w-40 sm:w-44 md:w-48 mx-2 my-4 text-center">
      <h3 className="text-sm font-medium mb-1 text-[#374151]">{category}</h3>
      <Doughnut data={data} options={options} />
    </div>
  );
};


const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const navigate = useNavigate();

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user")); // switched to localStorage
  if (!user || user.userType?.toUpperCase() !== "ADMIN") {
    navigate("/"); // redirected to login for clarity
    return;
  }

  const syncLogout = (e) => {
    if (e.key === "logout-event") {
      localStorage.removeItem("user"); // clear stored user
      navigate("/");
    }
  };

  window.addEventListener("storage", syncLogout);
  return () => window.removeEventListener("storage", syncLogout);
}, [navigate]);

// 🚪 Logout Handler
const handleLogout = () => {
  localStorage.removeItem("user"); // switched to localStorage
  localStorage.setItem("logout-event", Date.now()); // sync signal across tabs
  navigate("/");
};


  const loadFeedbacks = async pageNum => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:8080/api/feedback', {
        params: { page: pageNum, limit: PAGE_SIZE },
      });
      const rows = Array.isArray(data) ? data : data.rows;
      if (rows.length < PAGE_SIZE) setHasMore(false);
      setFeedbacks(rows);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch feedbacks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedbacks(1);
  }, []);

  const handleForward = async feedbackId => {
    try {
      await axios.post(`http://localhost:8080/api/feedback/forward/${feedbackId}`);
      toast.success(`Feedback ID ${feedbackId} forwarded.`);
      setFeedbacks(prev =>
        prev.map(f =>
          f.feedbackId === feedbackId ? { ...f, status: 'IN_PROGRESS' } : f
        )
      );
    } catch (err) {
      console.error('Forward failed:', err);
      toast.error('Could not forward feedback.');
    }
  };

  const handleReject = async feedbackId => {
    try {
      await axios.delete(`http://localhost:8080/api/feedback/${feedbackId}`);
      toast.error(`Feedback ID ${feedbackId} rejected and removed.`, {
        position: 'top-center',
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: 'colored',
      });
      setFeedbacks(prev => prev.filter(f => f.feedbackId !== feedbackId));
    } catch (err) {
      console.error('Delete failed:', err);
      toast.error('Could not delete feedback.');
    }
  };

    const summary = feedbacks.reduce((acc, fb) => {
    const cat = fb.category || 'Uncategorized';
    const isCompleted = fb.feedback_type === 'APPRECIATION' || fb.status === 'RESOLVED';
    const st = isCompleted ? 'COMPLETED' : fb.status.toUpperCase();

    if (!acc[cat]) acc[cat] = { OPEN: 0, IN_PROGRESS: 0, COMPLETED: 0 };
    if (st in acc[cat]) acc[cat][st]++;
    return acc;
  }, {});

  const filteredFeedbacks = feedbacks.filter(fb =>
    fb.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fb.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedFeedbacks = [...filteredFeedbacks].sort((a, b) => {
    if (sortOrder === 'progress') {
      const getStatusRank = status => {
        const isCompleted = status === 'RESOLVED' || status === 'APPRECIATION';
        if (isCompleted) return 2;
        if (status === 'IN_PROGRESS') return 1;
        return 0;
      };
      return getStatusRank(a.status) - getStatusRank(b.status);
    } else {
      return a.feedbackId - b.feedbackId;
    }
  });

  const paginatedFeedbacks = sortedFeedbacks.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-[#001f2b] fixed w-full top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="text-white text-lg font-semibold tracking-wide">Feedback Forge</div>
          <div className="flex items-center gap-6">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="px-3 py-1 rounded-lg text-sm text-gray-700 w-48"
            />
            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className="px-3 py-1 rounded-lg text-sm text-gray-700 w-48"
            >
              <option value="id">Sort by Feedback ID</option>
              <option value="progress">Sort by Progress</option>
            </select>
            <button onClick={() => {
  localStorage.clear(); 
  window.location.href = '/'; 
}} className="bg-white text-[#00295B] text-sm font-semibold px-3 py-1 rounded-lg hover:bg-gray-200 w-24">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Dashboard */}
      <div className="pt-24 px-6 py-10 bg-[#e6f0fa] min-h-screen">
        <h1 className="text-4xl font-bold text-[#0f172a] mb-10 text-center">Admin Dashboard</h1>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(summary).map(([cat, cnt]) => (
            <DepartmentDonut
              key={cat}
              category={cat}
              open={cnt.OPEN}
              inProgress={cnt.IN_PROGRESS}
              completed={cnt.COMPLETED}
            />
          ))}
        </div>

        {/* Feedback Table */}
        <div className="bg-white border border-[#cbd5e1] rounded-2xl shadow-xl p-6 max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-[#0f172a] mb-6">Recent Requests</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left text-gray-700">
              <thead className="bg-[#0f172a] text-white">
                <tr>
                  {['ID', 'Category', 'Status', 'Description', 'Action'].map(h => (
                    <th key={h} className="px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedFeedbacks.map(fb => {
                  const isCompleted = fb.feedback_type === 'APPRECIATION' || fb.status === 'RESOLVED';
                  const displayStatus = isCompleted ? 'COMPLETED' : fb.status;
                  const colorClass =
                    displayStatus === 'OPEN' ? 'bg-red-500' :
                    displayStatus === 'IN_PROGRESS' ? 'bg-yellow-500' :
                    'bg-green-500';

                  return (
                    <tr key={fb.feedbackId} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">{fb.feedbackId}</td>
                      <td className="px-4 py-3">{fb.category}</td>
                      <td className="px-4 py-3 flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${colorClass}`} />
                        <span className="text-gray-600 text-sm font-medium">
                          {displayStatus.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3">{fb.description}</td>
                      <td className="px-4 py-3">
                        {isCompleted ? (
                          <span className="text-green-600 text-xs font-semibold">Completed</span>
                        ) : ['OPEN', 'IN_PROGRESS'].includes(fb.status) ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleForward(fb.feedbackId)}
                              className="bg-[#001f2b] text-white text-xs px-3 py-1 rounded-md hover:bg-blue-700"
                            >
                              Forward
                            </button>
                            <button
                              onClick={() => handleReject(fb.feedbackId)}
                              className="bg-red-500 text-white text-xs px-3 py-1 rounded-md hover:bg-red-600"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">Unknown</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-4 gap-2">
            <button
              onClick={() => {
                if (page > 1) {
                  const prev = page - 1;
                  setPage(prev);
                  loadFeedbacks(prev);
                }
              }}
              disabled={page === 1}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Previous
            </button>
            <span className="px-3 py-1">{`Page ${page}`}</span>
            <button
              onClick={() => {
                const next = page + 1;
                setPage(next);
                loadFeedbacks(next);
              }}
              disabled={!hasMore}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#001f2b] text-white text-sm text-center py-4 mt-12">
        © Tech Mahindra | Developed by Team Syntech
      </footer>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar
        closeOnClick
        pauseOnHover={false}
        draggable={false}
        theme="colored"
      />
    </div>
  );
};

export default AdminDashboard;