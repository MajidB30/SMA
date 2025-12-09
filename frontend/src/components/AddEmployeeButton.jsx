import React from 'react';

export default function AddEmployeeButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm"
    >
      <span className="text-xl">+</span>
      <span>Add Employee</span>
    </button>
  );
}

