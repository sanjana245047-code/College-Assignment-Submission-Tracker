import React from 'react';

export default function Dashboard({ assignments = [] }) {
  // Compute counts
  const total = assignments.length;
  const submitted = assignments.filter((a) => a.status === 'Submitted').length;
  const pending = assignments.filter((a) => a.status === 'Pending').length;
  const late = assignments.filter((a) => a.status === 'Late').length;

  const cards = [
    {
      label: 'Total Assignments',
      value: total,
      color: 'var(--color-total)',
      bgLight: 'var(--color-total-bg)',
      borderLight: 'var(--color-total-border)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
      ),
    },
    {
      label: 'Submitted',
      value: submitted,
      color: 'var(--color-submitted)',
      bgLight: 'var(--color-submitted-bg)',
      borderLight: 'var(--color-submitted-border)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Pending',
      value: pending,
      color: 'var(--color-pending)',
      bgLight: 'var(--color-pending-bg)',
      borderLight: 'var(--color-pending-border)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Late',
      value: late,
      color: 'var(--color-late)',
      bgLight: 'var(--color-late-bg)',
      borderLight: 'var(--color-late-border)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="dashboard-grid">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="dashboard-card"
          style={{
            '--card-color': card.color,
            '--card-bg-light': card.bgLight,
            '--card-border-light': card.borderLight,
          }}
        >
          <div className="card-icon-wrapper">{card.icon}</div>
          <div className="card-info">
            <span className="card-label">{card.label}</span>
            <span className="card-value">{card.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
