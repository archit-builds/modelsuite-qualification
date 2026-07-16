import { inputCls, labelCls } from '../registerConfig';

const StepAccess = ({ password, setPassword, role, setRole }) => (
  <>
    <div>
      <p className="wizard-kicker">Step 2 of 4</p>
      <h2 className="wizard-title">Secure your workspace.</h2>
    </div>
    <div className="flex flex-col gap-2 group">
      <label className={labelCls} htmlFor="reg-password">Password</label>
      <input
        id="reg-password"
        type="password"
        placeholder="At least 6 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={6}
        className={inputCls}
      />
    </div>
    <div className="flex flex-col gap-2 group">
      <label className={labelCls} htmlFor="role">Role</label>
      <select
        id="role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className={`${inputCls} custom-select cursor-pointer`}
      >
        <option value="Talent">Talent</option>
        <option value="Admin">Admin</option>
      </select>
    </div>
  </>
);

export default StepAccess;
