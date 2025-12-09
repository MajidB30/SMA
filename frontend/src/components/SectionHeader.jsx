import React from "react";

const SectionHeader = ({ icon, title, showAllText = "Show All", onShowAll }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      {/* Left side - Icon and Title */}
      <div className="flex items-center gap-3">
        {icon && <div className="text-teal-600">{icon}</div>}
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      </div>

      {/* Right side - Show All Button */}
      {onShowAll && (
        <button
          onClick={onShowAll}
          className="text-teal-600 hover:text-teal-700 font-medium text-sm flex items-center gap-1 transition-colors"
        >
          {showAllText}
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
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default SectionHeader;