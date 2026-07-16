import { inputCls, labelCls } from '../registerConfig';

const StepIdentity = ({ name, setName, email, setEmail }) => (
  <>
    <div>
      <p className="wizard-kicker">Step 1 of 4</p>
      <h2 className="wizard-title">Tell us who is joining.</h2>
    </div>
    <div className="flex flex-col gap-2 group">
      <label className={labelCls} htmlFor="name">Full Name</label>
      <input
        id="name"
        type="text"
        placeholder="Jane Doe"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className={inputCls}
      />
    </div>
    <div className="flex flex-col gap-2 group">
      <label className={labelCls} htmlFor="reg-email">Email address</label>
      <input
        id="reg-email"
        type="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className={inputCls}
      />
    </div>
  </>
);

export default StepIdentity;
