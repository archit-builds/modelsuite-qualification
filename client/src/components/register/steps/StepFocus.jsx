import { labelCls, SKILL_OPTIONS, INTEREST_OPTIONS } from '../registerConfig';
import WizardPills from '../WizardPills';

const StepFocus = ({ skills, onToggleSkill, interests, onToggleInterest }) => (
  <>
    <div>
      <p className="wizard-kicker">Step 3 of 4</p>
      <h2 className="wizard-title">Shape your profile signal.</h2>
      <p className="wizard-copy">
        Pick a few strengths and interests. These make the setup feel personal without changing the backend payload.
      </p>
    </div>
    <div className="wizard-choice-block">
      <span className={labelCls}>Skills</span>
      <WizardPills options={SKILL_OPTIONS} selected={skills} onToggle={onToggleSkill} />
    </div>
    <div className="wizard-choice-block">
      <span className={labelCls}>Interests</span>
      <WizardPills options={INTEREST_OPTIONS} selected={interests} onToggle={onToggleInterest} />
    </div>
  </>
);

export default StepFocus;
