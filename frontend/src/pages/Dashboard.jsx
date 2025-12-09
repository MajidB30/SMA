import React from "react";
import Sidebar from "../components/Sidebar";
import WelcomeHeader from "../components/WelcomeHeader";
import ProfileCompletionCard from "../components/ProfileCompletionCard";
import StatsOverview from "../components/StatsOverview";
import TalentPoolSection from "../components/TalentPoolSection";
import MonthlyPayrollExpenses from "../components/MonthlyPayrollExpenses";
import RecruitmentPipelineOverview from "../components/RecruitmentPipelineOverview";
import QuickActions from '../components/QuickActions';
import PendingApprovals from '../components/PendingApprovals';
import RecentAnnouncements from '../components/RecentAnnouncements';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex" style={{ marginLeft: "262px" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-1">
        <div className="p-4 sm:p-6 lg:p-8 lg:pr-12">
          {/* Welcome Header */}
          <WelcomeHeader maxWidth="1505px" />

          {/* Profile Completion Card */}
          <div className="mt-8">
            <ProfileCompletionCard maxWidth="1505px" />
          </div>

          {/* Talent Pool Section */}
          <div className="mt-8">
            <TalentPoolSection />
          </div>

          {/* Stats Overview - NEW! */}
          <div className="mt-8">
            <StatsOverview maxWidth="1505px" />
          </div>

          {/* Add the two charts side by side */}
          <div
            className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
            style={{ maxWidth: "1505px" }}
          >
            <MonthlyPayrollExpenses />
            <RecruitmentPipelineOverview />
          </div>

          <div className="mt-8">
            <QuickActions maxWidth="1505px" />
          </div>


          {/* Pending Approvals & Recent Announcements - NEW! */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ maxWidth: "1505px" }}>
            <PendingApprovals />
            <RecentAnnouncements />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
