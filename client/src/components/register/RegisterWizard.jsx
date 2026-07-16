import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import API from '../../api/axios';
import { STEPS } from './registerConfig';
import StepIdentity from './steps/StepIdentity';
import StepAccess from './steps/StepAccess';
import StepFocus from './steps/StepFocus';
import StepReview from './steps/StepReview';

const RegisterWizard = () => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState('next');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Talent');
  const [skills, setSkills] = useState(['React']);
  const [interests, setInterests] = useState(['Frontend']);
  const { login } = useAuth();
  const navigate = useNavigate();

  const progress = useMemo(() => ((step + 1) / STEPS.length) * 100, [step]);

  const toggleValue = (value, values, setter) => {
    setter(values.includes(value) ? values.filter((v) => v !== value) : [...values, value]);
  };

  const canContinue = () => {
    if (step === 0) return name.trim() && email.trim();
    if (step === 1) return password.length >= 6 && role;
    if (step === 2) return skills.length > 0 && interests.length > 0;
    return true;
  };

  const goNext = () => {
    if (!canContinue()) return;
    setDirection('next');
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setDirection('back');
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < STEPS.length - 1) { goNext(); return; }
    try {
      const { data } = await API.post('/auth/register', { name, email, password, role });
      login(data);
      data.role === 'Admin' ? navigate('/admin/dashboard') : navigate('/talent/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0: return <StepIdentity name={name} setName={setName} email={email} setEmail={setEmail} />;
      case 1: return <StepAccess password={password} setPassword={setPassword} role={role} setRole={setRole} />;
      case 2: return (
        <StepFocus
          skills={skills}
          onToggleSkill={(v) => toggleValue(v, skills, setSkills)}
          interests={interests}
          onToggleInterest={(v) => toggleValue(v, interests, setInterests)}
        />
      );
      case 3: return <StepReview name={name} email={email} role={role} skills={skills} interests={interests} />;
      default: return null;
    }
  };

  return (
    <>
      <div
        className="wizard-progress relative z-10 animate-fade-slide"
        style={{ animationDelay: '0.18s', animationFillMode: 'both' }}
      >
        <div className="wizard-progress-labels">
          {STEPS.map((item, index) => (
            <span key={item} className={index <= step ? 'wizard-step-active' : ''}>{item}</span>
          ))}
        </div>
        <div className="wizard-progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="wizard-shell relative z-10 animate-fade-slide"
        style={{ animationDelay: '0.22s', animationFillMode: 'both' }}
      >
        <div key={step} className={`wizard-step-panel wizard-slide-${direction}`}>
          {renderStep()}
        </div>
        <div className="wizard-actions">
          <button type="button" onClick={goBack} disabled={step === 0} className="wizard-secondary-btn">
            Back
          </button>
          <button type="submit" disabled={!canContinue()} className="wizard-primary-btn btn-gradient">
            {step === STEPS.length - 1 ? 'Create Profile' : 'Continue'}
          </button>
        </div>
      </form>
    </>
  );
};

export default RegisterWizard;
