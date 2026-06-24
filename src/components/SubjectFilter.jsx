import React from 'react';

export default function SubjectFilter({ assignments = [], activeFilter = 'All', onChangeFilter }) {
  // Extract unique subjects from assignments, filter out empty values, and sort them
  const subjects = ['All', ...new Set(
    assignments
      .map((a) => a.subject?.trim())
      .filter((s) => s && s.length > 0)
  )].sort((a, b) => {
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="filter-section">
      <div className="table-header-row">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Assignments List
          </h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            Showing {activeFilter === 'All' ? 'all' : `"${activeFilter}"`} assignments
          </span>
        </div>

        <div className="filter-pills">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => onChangeFilter(subject)}
              className={`filter-pill ${activeFilter === subject ? 'active' : ''}`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
