const WizardPills = ({ options, selected, onToggle }) => (
  <div className="wizard-pill-grid">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onToggle(option)}
        className={`wizard-pill ${selected.includes(option) ? 'wizard-pill-active' : ''}`}
      >
        <span>{option}</span>
      </button>
    ))}
  </div>
);

export default WizardPills;
