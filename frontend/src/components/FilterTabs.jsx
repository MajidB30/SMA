import React from 'react';

export default function FilterTabs({ activeTab, setActiveTab }) {
  const tabs = [
    'All', 
    'Active', 
    'Under Renewal', 
    'Expiring Soon', 
    'Expired', 
    'Terminated', 
    'Completed', 
    'On Vacation', 
    'Under Investigation'
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
            activeTab === tab
              ? 'bg-teal-600 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}