import React from 'react';
import { Calendar, Clock, AlertCircle, Info } from 'lucide-react';

const RecentAnnouncements = ({ maxWidth = "740px" }) => {
  const announcements = [
    {
      title: "Attendance System Update",
      description: "The attendance system will be updated this Sunday. Please use the new system starting Monday.",
      date: "Dec 1, 2024",
      priority: "High",
      priorityColor: "text-orange-600",
      priorityBgColor: "bg-orange-50",
      priorityBorderColor: "border-orange-200"
    },
    {
      title: "Professional Development Workshop",
      description: "You are invited to attend the Professional Development Workshop on Thursday in the main conference room at 2 PM.",
      date: "Nov 28, 2024",
      priority: "Medium",
      priorityColor: "text-blue-600",
      priorityBgColor: "bg-blue-50",
      priorityBorderColor: "border-blue-200"
    },
    {
      title: "National Day Holiday",
      description: "In celebration of National Day, the company will be closed on September 23rd and 24th. Work resumes on Sunday, September 25th.",
      date: "Sep 15, 2024",
      priority: "Urgent",
      priorityColor: "text-red-600",
      priorityBgColor: "bg-red-50",
      priorityBorderColor: "border-red-200"
    }
  ];

  return (
    <div className="w-full" style={{ maxWidth }}>
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-5 h-5 text-gray-900" />
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Announcements
          </h2>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {announcements.map((announcement, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
            >
              {/* Title and Priority Badge */}
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-base font-semibold text-gray-900 flex-1">
                  {announcement.title}
                </h3>
                <span
                  className={`ml-3 px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${announcement.priorityBgColor} ${announcement.priorityColor} border ${announcement.priorityBorderColor}`}
                >
                  {announcement.priority === "Urgent" && <AlertCircle className="w-3 h-3" />}
                  {announcement.priority === "High" && <AlertCircle className="w-3 h-3" />}
                  {announcement.priority === "Medium" && <Info className="w-3 h-3" />}
                  {announcement.priority}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                {announcement.description}
              </p>

              {/* Date */}
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                {announcement.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentAnnouncements;