import React from 'react';
import { Search, Filter, List } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="flex gap-3 items-center mb-4">
      {/* Search Input */}
      <div className="flex-1 relative bg-white rounded-lg border border-gray-200 shadow-sm">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search employee..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-transparent"
        />
      </div>
      
      {/* Filter Button */}
      <button className="p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm">
        <Filter className="w-5 h-5 text-gray-600" />
      </button>
      
      {/* List View Button */}
      <button className="p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm">
        <List className="w-5 h-5 text-gray-600" />
      </button>
    </div>
  );
}