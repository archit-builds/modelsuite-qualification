import { Link } from 'react-router-dom';
import RegisterWizard from '../components/register/RegisterWizard';

const Logo = () => (
  <img src="/modelsuite-talents.png" alt="ModelSuite Talents Logo" className="theme-logo w-72 h-auto object-contain mx-auto block hover:scale-105 transition-transform duration-300" />
);

const RegisterPage = () => {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[520px_1fr]">
      <div className="relative flex flex-col justify-center px-6 py-6 sm:px-10 lg:px-14 lg:py-8 bg-bg-card border-r border-border overflow-hidden sidebar-glow animate-fade-in">
        <div className="mb-3 relative z-10 animate-fade-slide" style={{ filter: 'drop-shadow(0 4px 16px rgba(59,130,246,0.3))', animationDelay: '0.1s', animationFillMode: 'both' }}>
          <Logo />
        </div>

        <div className="mb-4 text-center relative z-10 animate-fade-slide" style={{ animationDelay: '0.15s', animationFillMode: 'both' }}>
          <h1 className="text-[26px] font-bold tracking-tight text-text-primary mb-1.5">Profile Setup</h1>
          <p className="text-sm text-text-muted">Build your assessment profile in a few quick steps.</p>
        </div>

        <RegisterWizard />

        <p className="mt-6 text-sm text-text-muted text-center relative z-10 animate-fade-slide" style={{ animationDelay: '0.25s', animationFillMode: 'both' }}>
          Profile already configured?{' '}
          <Link to="/login" className="text-primary font-medium hover:text-text-primary hover:underline transition-all duration-200">
            Access portal
          </Link>
        </p>
      </div>

      <div className="hidden lg:flex flex-col items-center justify-center relative overflow-hidden p-16 animate-fade-in min-h-screen register-visual-panel"
        style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
        <div className="absolute top-12 right-12 group z-50">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-bg-input border border-border text-text-muted hover:text-primary hover:bg-bg-hover transition-all duration-300 cursor-help">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </div>

          <div className="absolute right-0 top-14 w-[340px] p-6 rounded-2xl bg-bg-card/95 backdrop-blur-xl border border-border shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] opacity-0 translate-y-3 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300">
            <h3 className="text-text-primary font-bold text-[15px] mb-4 font-display">Profile Setup Flow</h3>
            <ol className="flex flex-col gap-4 relative">
              <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-border rounded-full"></div>
              {['Identity', 'Secure access', 'Focus areas'].map((item, index) => (
                <li key={item} className="flex items-start gap-4 relative opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" style={{ transitionDelay: `${100 + index * 100}ms` }}>
                  <div className="w-[20px] h-[20px] rounded-full bg-[#3B82F6] flex-shrink-0 mt-0.5 border-[3px] border-bg-card relative z-10 shadow-[0_0_12px_rgba(59,130,246,0.5)]"></div>
                  <div>
                    <p className="text-[13px] font-semibold text-text-primary">{index + 1}. {item}</p>
                    <p className="text-[12px] text-text-muted mt-1 leading-relaxed">A focused step that keeps setup calm and fast.</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative z-10 max-w-[460px] w-full">
          <h2 className="text-[44px] font-extrabold leading-[1.12] tracking-tight gradient-text mb-5 animate-slide-left" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            Setup that feels<br />worth finishing.
          </h2>
          <p className="text-base text-text-muted leading-relaxed mb-12 animate-slide-left" style={{ animationDelay: '0.35s', animationFillMode: 'both' }}>
            A guided profile wizard turns registration into a polished first impression with clear momentum and less friction.
          </p>
          <div className="flex gap-10">
            {[{ num: '4', label: 'Guided Steps', delay: '0.4s' }, { num: 'Pills', label: 'Skill Picks', delay: '0.45s' }, { num: 'Fast', label: 'Same API', delay: '0.5s' }]
              .map(({ num, label, delay }) => (
                <div key={label} className="flex flex-col gap-1 animate-fade-slide hover:-translate-y-1 transition-transform duration-300 cursor-default" style={{ animationDelay: delay, animationFillMode: 'both' }}>
                  <span className="text-[28px] font-bold text-text-primary tracking-tight">{num}</span>
                  <span className="text-[11px] text-text-muted uppercase tracking-[0.8px] font-medium">{label}</span>
                </div>
              ))}
          </div>
        </div>

        <div className="absolute bottom-16 left-0 w-full marquee-container animate-fade-slide" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          <div className="animate-marquee gap-16">
            {['Premium Onboarding', 'Guided Setup', 'Clear Momentum', 'Profile Signal', 'Low Friction', 'Assessment Ready', 'Premium Onboarding', 'Guided Setup', 'Clear Momentum', 'Profile Signal', 'Low Friction', 'Assessment Ready'].map((word, i) => (
              <span key={i} className="text-[13px] md:text-[15px] font-bold uppercase tracking-[0.25em] text-text-faint/80 whitespace-nowrap">
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;