import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import CandidateCard from "./CandidateCard";

const TalentPoolSection = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Dummy candidates data with real examples
  const candidates = [
    {
      id: 1,
      name: "David Ochieng Otieno",
      position: "Mechanical Technician",
      experience: "5 yrs",
      location: "Kenya",
      readyDate: "Ready: Jan 30",
      status: "Available",
      avatar: null,
      initials: "DO",
    },
    {
      id: 2,
      name: "Ahmed Hassan Al-Rashid",
      position: "Senior Civil Engineer",
      experience: "8 yrs",
      location: "Egypt",
      readyDate: "Ready: Feb 15",
      status: "Available",
      avatar: null,
      initials: "AH",
    },
    {
      id: 3,
      name: "Maria Santos Rodriguez",
      position: "Registered Nurse",
      experience: "6 yrs",
      location: "Philippines",
      readyDate: "Ready: Jan 20",
      status: "Available",
      avatar: null,
      initials: "MS",
    },
    {
      id: 4,
      name: "Fatima Al-Zahra Ibrahim",
      position: "Accountant",
      experience: "4 yrs",
      location: "Jordan",
      readyDate: "Ready: Feb 10",
      status: "Available",
      avatar: null,
      initials: "F",
    },
    {
      id: 5,
      name: "Jose Miguel Fernandez",
      position: "Chef",
      experience: "8 yrs",
      location: "Philippines",
      readyDate: "Ready: Jan 15",
      status: "Available",
      avatar: null,
      initials: "JM",
    },
    {
      id: 6,
      name: "Samuel Kwame Asante",
      position: "Warehouse Manager",
      experience: "6 yrs",
      location: "Ghana",
      readyDate: "Ready: Feb 20",
      status: "Available",
      avatar: null,
      initials: "SK",
    },
  ];

  // Filter candidates based on search
  const filteredCandidates = candidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleShowAll = () => {
    console.log("Navigate to all candidates page");
    // Add your navigation logic here later
  };

  // Icon for section header
  const usersIcon = (
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-search w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" data-filename="components/dashboard/ManpowerSearch" data-linenumber="124" data-visual-selector-id="components/dashboard/ManpowerSearch124" data-source-location="components/dashboard/ManpowerSearch:124:12" data-dynamic-content="false"><circle cx="10" cy="7" r="4"></circle><path d="M10.3 15H7a4 4 0 0 0-4 4v2"></path><circle cx="17" cy="17" r="3"></circle><path d="m21 21-1.9-1.9"></path></svg>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-7 max-w-8xl mr-13">
      {/* Section Header with icon and Show All button */}
      <SectionHeader
        icon={usersIcon}
        title="Explore the Talent Pool"
        onShowAll={handleShowAll}
      />

      {/* Search Bar */}
      <div className="mb-6 mt-12">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search candidates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Candidates Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
        {filteredCandidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>

      {/* No results message */}
      {filteredCandidates.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No candidates found matching your search.
        </div>
      )}
    </div>
  );
};

export default TalentPoolSection;