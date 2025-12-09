import React, { useState } from "react";
import { useQuery } from '@tanstack/react-query';
import { getEmployees } from '../services/employeeService';
import AddEmployeeButton from "../components/AddEmployeeButton";
import AddEmployeeModal from "../components/AddEmployeeModal";
import StatsOverview from "../components/StatsOverview";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import EmployeeCard from "../components/EmployeeCard";
import Sidebar from "../components/Sidebar";

export default function Employees() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');

  // Fetch employees data
  const { data: employees, isLoading, isError, error } = useQuery({
    queryKey: ['employees'],
    queryFn: getEmployees,
  });


  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      {/* Main Content with left margin for sidebar */}
      <div className="flex-1 ml-64 p-8">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Employee Management
            </h1>
            <p className="text-gray-600">
              Track and monitor all employee data and attendance
            </p>
          </div>
          <AddEmployeeButton
            onClick={() => {
              setIsModalOpen(true);
            }}
          />
        </div>

        {/* Stats Overview - Full Width */}
        <div className="mb-8 w-full">
          <StatsOverview />
        </div>

        {/* Search Bar */}
        <SearchBar />

        {/* Filter Tabs */}
        <div className="mb-6">
          <FilterTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Employee Cards List */}
        <div className="space-y-4">
          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700">Error loading employees: {error.message}</p>
            </div>
          )}

          {/* Employee Cards - Map through the data */}
          {!isLoading && !isError && employees && employees.length > 0 && (
            <>
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Employees</h2>
                <p className="text-gray-600 text-sm">Total: {employees.length} employee{employees.length !== 1 ? 's' : ''}</p>
              </div>
              {employees.map((employee) => (
                <EmployeeCard key={employee.employee_id} employee={employee} />
              ))}
            </>
          )}

          {/* Empty State */}
          {!isLoading && !isError && employees && employees.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No employees found</p>
            </div>
          )}
        </div>

        {/* Modal */}
        <AddEmployeeModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
          }}
        />
      </div>
    </div>
  );
}