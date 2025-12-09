import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import { useCreateEmployee } from '../hooks/useEmployees';

const AddEmployeeModal = ({ isOpen, onClose }) => {
  const [employee_id, setEmployeeId] = useState("");
  const [department, setDepartment] = useState("");
  const [associated_contract, setAssociatedContract] = useState("");
  const [status, setStatus] = useState("Active");
  const [location, setLocation] = useState("Riyadh");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hire_date, setHireDate] = useState("");
  const [salary, setSalary] = useState("");
  const [full_name_en, setFullNameEn] = useState("");
  const [full_name_ar, setFullNameAr] = useState("");
  const [position_en, setPositionEn] = useState("");
  const [position_ar, setPositionAr] = useState("");
  const [contract_end_date, setContractEndDate] = useState("");
  const [nationality, setNationality] = useState("");
  const [passport_number, setPassportNumber] = useState("");
  const [iqama_number, setIqamaNumber] = useState("");

  const { mutate: addEmployee, isLoading } = useCreateEmployee();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    addEmployee(
      {
        employee_id,
        department,
        associated_contract,
        status,
        location,
        phone,
        email,
        hire_date,
        salary,
        full_name_en,
        full_name_ar,
        position_en,
        position_ar,
        contract_end_date,
        nationality,
        passport_number,
        iqama_number,
      },
      {
        onSuccess: () => {
          onClose();
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">

      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-2xl font-bold">Add New Employee</h2>
          <button
            onClick={onClose}
            type="button"
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Content */}
          <div className="p-6">
            {/* Employee Photo */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Employee Photo
              </label>
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img
                      src="https://via.placeholder.com/100"
                      alt="Employee"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button 
                    type="button"
                    className="absolute bottom-0 right-0 bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-full shadow-lg transition-colors"
                  >
                    <Upload size={16} />
                  </button>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter photo URL or upload image"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none mb-2"
                  />
                  <p className="text-sm text-gray-500">
                    Paste image URL or upload a professional photo
                  </p>
                </div>
              </div>
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Employee ID */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Employee ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={employee_id}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              {/* Associated Contract */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Associated Contract
                </label>
                <select 
                  value={associated_contract} 
                  onChange={(e) => setAssociatedContract(e.target.value)} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white"
                >
                  <option value="">Select a contract</option>
                  <option value="RCDC-2023">RCDC-2023</option> 
                  <option value="NEOM-2024">NEOM-2024</option>
                  <option value="CNT-2023">CNT-2023</option>
                </select>
              </div>

              {/* Full Name (English) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name (English) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={full_name_en}
                  onChange={(e) => setFullNameEn(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              {/* Full Name (Arabic) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name (Arabic) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={full_name_ar}
                  onChange={(e) => setFullNameAr(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  dir="rtl"
                  required
                />
              </div>

              {/* Position (English) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Position (English)
                </label>
                <input
                  type="text"
                  value={position_en}
                  onChange={(e) => setPositionEn(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Position (Arabic) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Position (Arabic)
                </label>
                <input
                  type="text"
                  value={position_ar}
                  onChange={(e) => setPositionAr(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  dir="rtl"
                />
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Department
                </label>
                <select 
                  value={department} 
                  onChange={(e) => setDepartment(e.target.value)} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white"
                >
                  <option value="">Select department</option>
                  <option value="HR">HR</option>
                  <option value="IT">IT</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select 
                  value={status} 
                  onChange={(e) => setStatus(e.target.value)} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Hire Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Hire Date
                </label>
                <input
                  type="date"
                  value={hire_date}
                  onChange={(e) => setHireDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Contract End Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contract End Date
                </label>
                <input
                  type="date"
                  value={contract_end_date}
                  onChange={(e) => setContractEndDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Salary */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Salary
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Nationality */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nationality
                </label>
                <input
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Passport Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Passport Number
                </label>
                <input
                  type="text"
                  value={passport_number}
                  onChange={(e) => setPassportNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Iqama Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Iqama Number
                </label>
                <input
                  type="text"
                  value={iqama_number}
                  onChange={(e) => setIqamaNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Location - Full Width */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>
              <select  
                value={location} 
                onChange={(e) => setLocation(e.target.value)}  
                className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none bg-white"
              >
                <option>Riyadh</option>
                <option>Jeddah</option>
                <option>Dammam</option>
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t bg-gray-50 sticky bottom-0">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {isLoading ? 'Creating...' : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployeeModal;