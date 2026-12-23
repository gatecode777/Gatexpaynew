"use client";
import React, { memo } from "react";
import TableSkeleton from "@/components/admin/TableSkeleton";
function RecentActivityCard({ recentActivities, onRefresh, loading }) {
  return (
    <div className="side-panel-card">
      <div className="side-panel-header">
        <h3 className="side-panel-title">Recent Activity</h3>
        <button type="button" className="side-panel-link" onClick={onRefresh}>
          See All
        </button>
      </div>

      {loading ? (
        <TableSkeleton rows={4} label="Loading recent activity" />
      ) : recentActivities.length === 0 ? (
        <div className="side-panel-empty">No recent activity.</div>
      ) : (
        <div className="recent-activity-list">
          {recentActivities.map((act) => (
            <div key={act.id} className="activity-item">
              <span
                className="activity-dot"
                style={{ backgroundColor: act.color }}
              />
              <span className="activity-text">{act.text}</span>
              <span className="activity-time">{act.timeAgo}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default memo(RecentActivityCard);
