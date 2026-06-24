import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import AssignmentForm from './components/AssignmentForm';
import AssignmentTable from './components/AssignmentTable';
import SubjectFilter from './components/SubjectFilter';

// Initial seed data to make the app look excellent on first load
const SEED_ASSIGNMENTS = [
  {
    id: 'seed-1',
    title: 'Database Architecture Assignment 1',
    subject: 'Database Systems',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
    status: 'Pending',
  },
  {
    id: 'seed-2',
    title: 'React Hooks Implementation Lab',
    subject: 'Web Development',
    dueDate: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], // 2 days ago
    status: 'Late',
  },
  {
    id: 'seed-3',
    title: 'Algorithms Analysis & Sorting',
    subject: 'Algorithms',
    dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0], // 7 days from now
    status: 'Submitted',
  },
];

function App() {
  // Load initial assignments from Local Storage or use seed data
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('college_assignments');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse assignments from Local Storage:', e);
        return SEED_ASSIGNMENTS;
      }
    }
    return SEED_ASSIGNMENTS;
  });

  const [editingAssignment, setEditingAssignment] = useState(null);
  const [filterSubject, setFilterSubject] = useState('All');
  const [toast, setToast] = useState(null);

  // Sync state to Local Storage
  useEffect(() => {
    localStorage.setItem('college_assignments', JSON.stringify(assignments));
  }, [assignments]);

  // Toast handler
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Handle addition & update
  const handleFormSubmit = (formData) => {
    if (formData.id) {
      // Update Mode
      setAssignments((prev) =>
        prev.map((item) => (item.id === formData.id ? formData : item))
      );
      setEditingAssignment(null);
      triggerToast('Assignment updated successfully!', 'success');
    } else {
      // Create Mode
      const newAssignment = {
        ...formData,
        id: Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
      };
      setAssignments((prev) => [newAssignment, ...prev]);
      triggerToast('Assignment added successfully!', 'success');
    }
  };

  // Start editing mode
  const handleStartEdit = (assignment) => {
    setEditingAssignment(assignment);
    // Smooth scroll to form on mobile viewports
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingAssignment(null);
  };

  // Delete assignment
  const handleDelete = (id) => {
    setAssignments((prev) => prev.filter((item) => item.id !== id));
    if (editingAssignment?.id === id) {
      setEditingAssignment(null);
    }
    triggerToast('Assignment deleted!', 'delete');
  };

  // Filter assignments list
  const filteredAssignments = filterSubject === 'All'
    ? assignments
    : assignments.filter((a) => a.subject === filterSubject);

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type}`}>
            {toast.type === 'success' ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '1.25rem', height: '1.25rem' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '1.25rem', height: '1.25rem' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* App Header */}
      <header className="app-header">
        <h1>College Assignment Submission Tracker</h1>
        <p>Manage your academic load, monitor due dates, and track your submissions easily.</p>
      </header>

      {/* Dashboard Metrics */}
      <Dashboard assignments={assignments} />

      {/* Main Workspace Layout */}
      <main className="main-layout">
        {/* Left pane: Add/Edit Form */}
        <section aria-label="Assignment Management Form">
          <AssignmentForm
            editingAssignment={editingAssignment}
            onSubmit={handleFormSubmit}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        {/* Right pane: Filtering & Assignments Table */}
        <section aria-label="Assignments List and Filtering" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Dynamic Subject Filters */}
          <SubjectFilter
            assignments={assignments}
            activeFilter={filterSubject}
            onChangeFilter={setFilterSubject}
          />

          {/* Assignments Table */}
          <AssignmentTable
            assignments={filteredAssignments}
            onEdit={handleStartEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
