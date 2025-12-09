import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MonthlyPayrollExpenses = ({ maxWidth = "740px" }) => {
  // Sample data for the chart
  const data = [
    { month: 'Jun', value: 0 },
    { month: 'Jul', value: 0 },
    { month: 'Aug', value: 0 },
    { month: 'Sep', value: 0 },
    { month: 'Oct', value: 0 },
    { month: 'Nov', value: 0 },
    { month: 'Dec', value: 0 },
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
            SAR {payload[0].value}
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
              <DollarSign className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Monthly Payroll Expenses
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Track payroll spending trends over the last 6 months
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-red-500">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">0.0% vs last month</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-xs font-medium text-blue-600 mb-1">6-Month Total</p>
            <p className="text-2xl font-bold text-blue-900">SAR 0</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-xs font-medium text-purple-600 mb-1">Monthly Average</p>
            <p className="text-2xl font-bold text-purple-900">SAR 0</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <p className="text-xs font-medium text-orange-600 mb-1">Monthly Change</p>
            <p className="text-2xl font-bold text-orange-900">+0.0%</p>
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={data}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false}
                stroke="#e5e7eb"
              />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 12 }}
                domain={[0, 4]}
                ticks={[0, 1, 2, 3, 4]}
              />
              <Tooltip 
                content={<CustomTooltip />}
                cursor={{ 
                  stroke: '#14b8a6', 
                  strokeWidth: 2,
                  strokeDasharray: '5 5'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#14b8a6" 
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 4 }}
                activeDot={{ r: 6, fill: '#14b8a6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MonthlyPayrollExpenses;