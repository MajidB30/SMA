import React from "react";

const CandidateCard = ({ candidate }) => {
  const {
    name,
    position,
    experience,
    location,
    readyDate,
    status,
    avatar,
    initials,
  } = candidate;

  return (
    <div className=" border border-gray-200 rounded-xl px-4 py-6 hover:shadow-lg transition-shadow">
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-full object-cover"
          />
        ) : (
          <div className="w-15 h-15 rounded-full bg-teal-500 flex items-center justify-center text-white text-2xl font-semibold">
            {initials || name.charAt(0)}
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className="text-center font-semibold text-gray-900 text-base mb-1">
        {name}
      </h3>

      {/* Position */}
      <p className="text-center text-teal-600 text-sm font-medium mb-4">
        {position}
      </p>

      {/* Experience and Location */}
      <div className="flex items-center justify-center gap-3 text-gray-500 text-xs mb-2">
        <div className="flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>{experience}</span>
        </div>
        <div className="flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{location}</span>
        </div>
      </div>

      {/* Ready Date */}
      <div className="flex items-center justify-center gap-1 text-blue-600 text-xs mb-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
          <line x1="16" x2="16" y1="2" y2="6" />
          <line x1="8" x2="8" y1="2" y2="6" />
          <line x1="3" x2="21" y1="10" y2="10" />
        </svg>
        <span>{readyDate}</span>
      </div>

      {/* Status Badge */}
      <div className="flex justify-center mb-4">
        <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
          {status}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-12">
        <button className="flex-1 px-4 py-1.5 border border-gray-300 text-gray-700 rounded-[4px] text-[12px] font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          View
        </button>
        <button className="flex-2 px-2 py-1.5 bg-white text-teal-600 border border-green-400 rounded-[4px] text-[12px] font-medium hover:bg-teal-700 transition-colors flex items-center justify-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          Hire Now
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
