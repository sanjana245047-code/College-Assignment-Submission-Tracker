import React, { useState, useEffect } from 'react';

export default function AssignmentForm({ editingAssignment, onSubmit, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Sync form states with editingAssignment when it changes
  useEffect(() => {
    if (editingAssignment) {
      setTitle(editingAssignment.title);
      setSubject(editingAssignment.subject);
      setDueDate(editingAssignment.dueDate);
      setStatus(editingAssignment.status);
      setErrors({});
      setTouched({});
    } else {
      resetForm();
    }
  }, [editingAssignment]);

  const resetForm = () => {
    setTitle('');
    setSubject('');
    setDueDate('');
    setStatus('Pending');
    setErrors({});
    setTouched({});
  };

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Live validation on blur
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    // Re-validate fields on blur
    const newErrors = { ...errors };
    if (field === 'title' && !title.trim()) {
      newErrors.title = 'Title is required';
    } else if (field === 'title') {
      delete newErrors.title;
    }

    if (field === 'subject' && !subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (field === 'subject') {
      delete newErrors.subject;
    }

    if (field === 'dueDate' && !dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else if (field === 'dueDate') {
      delete newErrors.dueDate;
    }
    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all as touched
    setTouched({
      title: true,
      subject: true,
      dueDate: true,
    });

    if (validate()) {
      const payload = {
        title: title.trim(),
        subject: subject.trim(),
        dueDate,
        status,
      };

      if (editingAssignment) {
        payload.id = editingAssignment.id;
      }

      onSubmit(payload);
      if (!editingAssignment) {
        resetForm();
      }
    }
  };

  return (
    <div className="panel">
      <h3 className="panel-title">
        {editingAssignment ? (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.25rem', height: '1.25rem', color: 'var(--theme-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
            Edit Assignment
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1.25rem', height: '1.25rem', color: 'var(--theme-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Add New Assignment
          </>
        )}
      </h3>

      <form onSubmit={handleSubmit} className="assignment-form" noValidate>
        {/* Title Input */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">Assignment Title</label>
          <input
            id="title"
            type="text"
            className={`form-control ${touched.title && errors.title ? 'input-invalid' : ''}`}
            placeholder="e.g., Database Design Lab 3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => handleBlur('title')}
          />
          {touched.title && errors.title && (
            <span className="form-error">{errors.title}</span>
          )}
        </div>

        {/* Subject Input */}
        <div className="form-group">
          <label htmlFor="subject" className="form-label">Subject</label>
          <input
            id="subject"
            type="text"
            className={`form-control ${touched.subject && errors.subject ? 'input-invalid' : ''}`}
            placeholder="e.g., Computer Science"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onBlur={() => handleBlur('subject')}
          />
          {touched.subject && errors.subject && (
            <span className="form-error">{errors.subject}</span>
          )}
        </div>

        {/* Due Date Input */}
        <div className="form-group">
          <label htmlFor="dueDate" className="form-label">Due Date</label>
          <input
            id="dueDate"
            type="date"
            className={`form-control ${touched.dueDate && errors.dueDate ? 'input-invalid' : ''}`}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            onBlur={() => handleBlur('dueDate')}
          />
          {touched.dueDate && errors.dueDate && (
            <span className="form-error">{errors.dueDate}</span>
          )}
        </div>

        {/* Status Dropdown */}
        <div className="form-group">
          <label htmlFor="status" className="form-label">Status</label>
          <select
            id="status"
            className="form-control"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Submitted">Submitted</option>
            <option value="Late">Late</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="btn-group">
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {editingAssignment ? 'Save Changes' : 'Add Assignment'}
          </button>
          
          {editingAssignment && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
