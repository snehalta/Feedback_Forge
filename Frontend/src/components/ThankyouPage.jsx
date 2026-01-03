import React from 'react';
import { useNavigate } from 'react-router-dom';

const ThankYouPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#e0e5ec] flex flex-col items-center justify-center px-6 py-10">
      <div className="mb-6">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center shadow-neomorph animate-ping-slow">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Message */}
      <h1 className="text-3xl font-bold text-[#00295B] mb-4">Thank You!</h1>
      <p className="text-gray-700 text-center max-w-md mb-6">
        Your feedback has been successfully submitted to the concerned authority. We appreciate your input!
      </p>

      <button
        onClick={() => navigate('/')}
        className="bg-[#00295B] text-white px-6 py-2 rounded hover:bg-[#001f47] transition"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default ThankYouPage;
