import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import service images
import gymImg from '../assets/gym.png';
import canteenImg from '../assets/canteen.jpg';
import medicalImg from '../assets/medical.png';
import transportImg from '../assets/transport.jpg';
import hospitalityImg from '../assets/hospitality.jpg';

const feedbackTypes = [
  { type: 'Appreciation', color: 'bg-green-100', textColor: 'text-green-800' },
  { type: 'Complaint', color: 'bg-red-100', textColor: 'text-red-800' },
  { type: 'Suggestion', color: 'bg-yellow-100', textColor: 'text-yellow-800' },
];

const serviceImages = {
  gym: gymImg,
  canteen: canteenImg,
  medical: medicalImg,
  transport: transportImg,
  hospitality: hospitalityImg,
};

const FeedbackPage = () => {
  const { service } = useParams();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(null);
  const [message, setMessage] = useState('');

  const handleSelect = (type) => {
    setSelectedType(type);
    setMessage('');
  };

  const handleSubmit = async () => {
    const payload = {
      category: service,
      feedbackType: selectedType.toUpperCase(),
      description: message,
      status: 'OPEN',
    };

    try {
      const response = await fetch('http://localhost:8080/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success('✅ Feedback submitted successfully!');
        setSelectedType(null);
        setMessage('');
        setTimeout(() => {
          navigate('/thanks');
        }, 2000);
      } else {
        toast.error('❌ Submission failed. Try again!');
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast.warn('⚠️ Unable to connect to server.');
    }
  };

  const formattedService = service.charAt(0).toUpperCase() + service.slice(1);
  const imageSrc = serviceImages[service.toLowerCase()];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-6 py-6">
      {/* Navbar */}
      <div className="w-full max-w-6xl flex justify-between items-center bg-purple-800 text-white px-6 py-4 rounded-xl mb-8 shadow-md">
        <h1 className="text-2xl font-bold">{formattedService} Feedback</h1>
        <button
          onClick={() => navigate('/logout')}
          className="bg-white text-purple-800 px-4 py-2 rounded hover:bg-gray-100 transition font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Image and Feedback Tiles */}
      <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl items-start">
        {/* Image on the left */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt={`${formattedService} illustration`}
            className="w-full md:w-1/2 rounded-xl shadow-md"
          />
        )}

        {/* Feedback tiles on the right */}
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          

          {feedbackTypes.map(({ type, color, textColor }) => (
            <div
              key={type}
              onClick={() => handleSelect(type)}
              className={`cursor-pointer ${color} ${textColor} rounded-xl shadow-md p-6 text-center transition-transform transform hover:-translate-y-1 hover:shadow-xl`}
            >
              <h2 className="text-2xl font-semibold mb-2">{type}</h2>
              <p className="text-sm">
                Click to provide your {type.toLowerCase()} feedback.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Feedback Form */}
      {selectedType && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6 relative">
            <button
              onClick={() => setSelectedType(null)}
              className="absolute top-2 right-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold text-purple-900 mb-4">
              Your {selectedType} Feedback
            </h3>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-4 rounded-xl bg-[#e0e5ec] text-gray-800 shadow-inner border-none resize-none focus:outline-none focus:ring-2 focus:ring-purple-800 transition-all"
              placeholder={`Write your ${selectedType.toLowerCase()} here...`}
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSubmit}
                className="bg-purple-800 text-white px-6 py-2 rounded hover:bg-purple-900 transition"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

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

export default FeedbackPage;
