import React from 'react';
import { ArrowRightLeft, FileText, ClipboardList, Home, Download, Calendar, ArrowRight } from 'lucide-react';

const QuickActions = ({ maxWidth = "1505px" }) => {
  const actions = [
    {
      title: "Replace Employee Request",
      description: "Initiate a request to replace an employee.",
      icon: ArrowRightLeft,
      iconColor: "text-indigo-600",
      iconBgColor: "bg-indigo-50",
      onClick: () => console.log("Replace Employee clicked")
    },
    {
      title: "Create New Contract",
      description: "Get a price estimate for new manpower contracts.",
      icon: FileText,
      iconColor: "text-purple-600",
      iconBgColor: "bg-purple-50",
      onClick: () => console.log("Create Contract clicked")
    },
    {
      title: "Submit Request",
      description: "File a new HR or administrative request.",
      icon: ClipboardList,
      iconColor: "text-teal-600",
      iconBgColor: "bg-teal-50",
      onClick: () => console.log("Submit Request clicked")
    },
    {
      title: "Ewaa Service",
      description: "Accommodation services for employees.",
      icon: Home,
      iconColor: "text-orange-600",
      iconBgColor: "bg-orange-50",
      onClick: () => console.log("Ewaa Service clicked")
    },
    {
      title: "Monthly Report",
      description: "Download the latest operational reports.",
      icon: Download,
      iconColor: "text-pink-600",
      iconBgColor: "bg-pink-50",
      onClick: () => console.log("Monthly Report clicked")
    },
    {
      title: "Schedule Meeting",
      description: "Organize and schedule team meetings.",
      icon: Calendar,
      iconColor: "text-teal-600",
      iconBgColor: "bg-teal-50",
      onClick: () => console.log("Schedule Meeting clicked")
    }
  ];

  return (
    <div className="w-full" style={{ maxWidth }}>
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Quick Actions
        </h2>

        {/* Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className="group relative bg-white border border-gray-200 rounded-lg p-6 text-left hover:shadow-md hover:border-gray-300 transition-all duration-200"
            >
              {/* Icon */}
              <div className={`${action.iconBgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <action.icon className={`w-6 h-6 ${action.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {action.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {action.description}
              </p>

              {/* Arrow Icon */}
              <div className="absolute bottom-6 right-6">
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;