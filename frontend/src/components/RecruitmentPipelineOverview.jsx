import React from 'react';
import { Users, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RecruitmentPipelineOverview = ({ maxWidth = "740px" }) => {
  // Sample data for the chart
  const data = [
    { stage: 'Sourced', count: 2 },
    { stage: 'Shortlisted', count: 6 },
    { stage: 'Interview', count: 7 },
    { stage: 'Approved', count: 5 },
    { stage: 'Mobilized', count: 0 },
    { stage: 'On-site', count: 0 },
  ];

  // Custom Tooltip Component
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-teal-50 border border-teal-200 rounded-lg px-3 py-2 shadow-sm">
          <p className="text-sm font-medium text-gray-900">
            {label}
          </p>
          <p className="text-sm font-semibold text-teal-600">
            {payload[0].value} candidates
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full" style={{ maxWidth }}>
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-3">
            <div className="bg-teal-50 p-2 rounded-lg mt-1">
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Recruitment Pipeline Overview
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Track candidate progress across all active contracts
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-teal-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">0.0% conversion rate</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <div className="bg-teal-50 rounded-lg p-4">
            <p className="text-xs font-medium text-teal-600 mb-1">Total Candidates</p>
            <p className="text-2xl font-bold text-teal-900">18</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-xs font-medium text-purple-600 mb-1">Active Contracts</p>
            <p className="text-2xl font-bold text-purple-900">5</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-xs font-medium text-green-600 mb-1">Conversion Rate</p>
            <p className="text-2xl font-bold text-green-900">0.0%</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <p className="text-xs font-medium text-orange-600 mb-1">Avg. Time to Hire</p>
            <p className="text-2xl font-bold text-orange-900">18 days</p>
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={data}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false}
                stroke="#e5e7eb"
              />
              <XAxis 
                dataKey="stage" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 12 }}
                domain={[0, 8]}
                ticks={[0, 2, 4, 6, 8]}
              />
              <Tooltip 
                content={<CustomTooltip />}
                cursor={{ fill: 'rgba(20, 184, 166, 0.1)' }}
              />
              <Bar 
                dataKey="count" 
                fill="#14b8a6" 
                radius={[6, 6, 0, 0]}
                maxBarSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentPipelineOverview;