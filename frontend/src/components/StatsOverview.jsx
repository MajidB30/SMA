import React from 'react';
import { Users, FileText, ClipboardList, TrendingUp } from 'lucide-react';

const StatsOverview = ({ maxWidth = "1505px" }) => {
  const stats = [
    {
      title: "Total Employees",
      value: "10",
      change: "+12% this month",
      icon: Users,
      iconColor: "text-teal-600",
      isPositive: true
    },
    {
      title: "Active Contracts",
      value: "7",
      change: "+8% this month",
      icon: FileText,
      iconColor: "text-teal-600",
      isPositive: true
    },
    {
      title: "Pending Requests",
      value: "30",
      change: "5 new today",
      icon: ClipboardList,
      iconColor: "text-teal-600",
      isPositive: false
    },
    {
      title: "Contract Expiring",
      value: "0",
      change: "Next 3 months",
      icon: TrendingUp,
      iconColor: "text-teal-600",
      isPositive: false
    }
  ];

  return (
    <div className="w-full" style={{ maxWidth }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 hover:shadow-md transition-shadow duration-200"
          >
            {/* Header with Title and Icon */}
            <div className="flex items-start justify-between mt-4 mx-2">
              <h3 className="text-sm font-medium text-gray-600">
                {stat.title}
              </h3>
              <div className={` p-2 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>

            {/* Value */}
            <div className="mb-4 mx-2" >
              <p className="text-3xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>

            {/* Change Indicator */}
            <div className="flex items-center mx-2">
              {stat.isPositive && (
                <svg 
                  className="w-4 h-4 text-teal-600 mr-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" 
                  />
                </svg>
              )}
              <p className={`text-sm ${stat.isPositive ? 'text-teal-600' : 'text-gray-500'}`}>
                {stat.change}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsOverview;