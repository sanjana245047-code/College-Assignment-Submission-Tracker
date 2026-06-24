import React from 'react';

export default function AssignmentTable({ assignments = [], onEdit, onDelete }) {
  // Helper to format date string to human-readable format
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  // Helper to check if the date is urgent (late or due within 2 days)
  const isUrgent = (dueDate, status) => {
    if (status === 'Submitted') return false;
    if (status === 'Late') return true;
    try {
      const due = new Date(dueDate);
      const today = new Date();
      // Set hours to 0 to compare dates accurately
      due.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      
      const diffTime = due - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 2; // Urgent if due in 2 days or already past
    } catch {
      return false;
    }
  };

  if (assignments.length === 0) {
    return (
      <div className="panel" style={{ flex: 1 }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '4rem', height: '4rem' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21m0 0l-.813-5.096L9 21zm0 0h4.992m-4.993 0H4.5m6.662-12.827L16.16 3.532m0 0L19.5 7.12m-3.34-3.588l1.161 7.228m-1.161-7.228l-9.018 9.017m0 0L3 18.25m4.24-4.24l7.228 1.16M3 18.25l5.096-.813m-5.096.813h14.25m-3.23-5.24l.813 5.096m-.813-5.096h4.5" />
            </svg>
          </div>
          <h3>No Assignments Found</h3>
          <p>Get started by creating a new assignment or adjusting your filters!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel" style={{ flex: 1 }}>
      <div className="table-wrapper">
        <table className="assignments-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Subject</th>
              <th>Due Date</th>
              <th>Status</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment) => {
              const urgent = isUrgent(assignment.dueDate, assignment.status);
              return (
                <tr key={assignment.id}>
                  <td data-label="Title" style={{ fontWeight: 600 }}>
                    {assignment.title}
                  </td>
                  <td data-label="Subject">
                    <span className="subject-badge">{assignment.subject}</span>
                  </td>
                  <td data-label="Due Date">
                    <span className={`date-badge ${urgent ? 'urgent' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {formatDate(assignment.dueDate)}
                    </span>
                  </td>
                  <td data-label="Status">
                    <span className={`status-badge ${assignment.status.toLowerCase()}`}>
                      {assignment.status}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="actions-cell">
                      {/* Edit Button */}
                      <button
                        className="btn-icon edit"
                        title="Edit Assignment"
                        onClick={() => onEdit(assignment)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                      </button>

                      {/* Delete Button */}
                      <button
                        className="btn-icon delete"
                        title="Delete Assignment"
                        onClick={() => onDelete(assignment.id)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
