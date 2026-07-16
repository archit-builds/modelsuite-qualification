import { useState } from 'react';
import SubmitTaskModal from './SubmitTaskModal';

const timelineSteps = [
  { key: 'accepted', label: 'Accepted' },
  { key: 'progress', label: 'In Progress' },
  { key: 'review', label: 'Under Review' },
  { key: 'done', label: 'Completed' },
];

const statusMeta = {
  Open: { index: 0, label: 'Open', tone: 'status-badge-Open' },
  Claimed: { index: 1, label: 'In Progress', tone: 'status-badge-Claimed' },
  Submitted: { index: 2, label: 'Under Review', tone: 'status-badge-Submitted' },
  Approved: { index: 3, label: 'Completed', tone: 'status-badge-Approved' },
  Rejected: { index: 1, label: 'Needs Revision', tone: 'status-badge-Rejected' },
};

const IconCalendar = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="14" height="14" rx="2"/>
    <path d="M7 2v4M13 2v4M3 9h14"/>
  </svg>
);

const IconUpload = () => (
  <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 14V4M6 8l4-4 4 4"/>
    <path d="M3 17h14"/>
  </svg>
);

const fmtDate = (raw) => {
  if (!raw) return 'No due date';
  try {
    const d = new Date(raw);
    if (isNaN(d)) return raw;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch { return raw; }
};

const getProgress = (status) => {
  const index = statusMeta[status]?.index ?? 0;
  return Math.round(((index + 1) / timelineSteps.length) * 100);
};

const MyTasksList = ({ tasks, onRefresh }) => {
  const [submitTarget, setSubmitTarget] = useState(null);

  if (!tasks || tasks.length === 0) {
    return (
      <div className="talent-empty-state">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
        <strong>No active assignments yet</strong>
        <span>Claim a task from the opportunity queue and it will appear here as a timeline.</span>
      </div>
    );
  }

  return (
    <>
      <div className="talent-task-grid">
        {tasks.map((task, i) => {
          const meta = statusMeta[task.status] || statusMeta.Open;
          const progress = getProgress(task.status);

          return (
            <article key={task._id} className="talent-command-card table-row-animate" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="talent-task-topline">
                <span className={`talent-status-pill ${meta.tone}`}>{meta.label}</span>
                <span className="talent-task-due"><IconCalendar /> {fmtDate(task.dueDate)}</span>
              </div>

              <div className="talent-task-main">
                <h3>{task.title || 'Untitled Task'}</h3>
                <p>{task.description || 'No description provided.'}</p>
              </div>

              <div className="talent-timeline" style={{ '--task-progress': `${progress}%` }}>
                <div className="talent-timeline-rail"><span /></div>
                <div className="talent-timeline-steps">
                  {timelineSteps.map((step, index) => (
                    <div key={step.key} className={index <= meta.index ? 'timeline-step timeline-step-complete' : 'timeline-step'}>
                      <span>{index + 1}</span>
                      <p>{step.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="talent-card-footer">
                <div>
                  <span>Pipeline progress</span>
                  <strong>{progress}%</strong>
                </div>
                {(task.status === 'Claimed' || task.status === 'Submitted' || task.status === 'Rejected') && (
                  <button onClick={() => setSubmitTarget(task)} className="talent-submit-btn">
                    <IconUpload />
                    {task.status === 'Submitted' ? 'Update Submission' : 'Submit Work'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {submitTarget && (
        <SubmitTaskModal
          task={submitTarget}
          onClose={() => setSubmitTarget(null)}
          onSubmitted={() => { setSubmitTarget(null); if (onRefresh) onRefresh(); }}
        />
      )}
    </>
  );
};

export default MyTasksList;