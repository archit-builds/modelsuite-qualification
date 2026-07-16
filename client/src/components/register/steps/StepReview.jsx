const StepReview = ({ name, email, role, skills, interests }) => (
  <>
    <div>
      <p className="wizard-kicker">Step 4 of 4</p>
      <h2 className="wizard-title">Ready to launch.</h2>
      <p className="wizard-copy">
        Review the essentials, then create the same account type the platform already supports.
      </p>
    </div>
    <div className="wizard-review-card">
      <div><span>Name</span><strong>{name || '-'}</strong></div>
      <div><span>Email</span><strong>{email || '-'}</strong></div>
      <div><span>Role</span><strong>{role}</strong></div>
      <div>
        <span>Focus</span>
        <strong>{[...skills.slice(0, 2), ...interests.slice(0, 1)].join(', ')}</strong>
      </div>
    </div>
  </>
);

export default StepReview;
