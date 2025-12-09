import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';

const PendingApprovals = ({ maxWidth = "740px" }) => {
  // You can set this to true when there are actual approvals
  const hasApprovals = false;

  return (
    <div className="w-full" style={{ maxWidth }}>
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <Clock className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-semibold text-gray-900">
            Pending Approvals
          </h2>
        </div>

        {/* Empty State */}
        {!hasApprovals && (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            {/* Large Check Icon */}
            <div className="relative mb-6">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-16 h-16 text-gray-300" strokeWidth={2} />
              </div>
            </div>

            {/* Text */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Pending Approvals
            </h3>
            <p className="text-sm text-gray-500 text-center">
              All caught up! No items waiting for approval.
            </p>
          </div>
        )}

        {/* When you have approvals, you can add them here */}
        {hasApprovals && (
          <div className="space-y-3">
            {/* Add your approval items here */}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingApprovals;