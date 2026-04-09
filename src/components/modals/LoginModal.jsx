export default function LoginModal({ isSignupMode, setIsSignupMode, authForm, setAuthForm, onSubmit, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card auth-card">
        <div className="modal-header">
          <div>
            <h3>{isSignupMode ? 'Create your account' : 'Login to DesiConnect USA'}</h3>
            <p className="muted">
              {isSignupMode
                ? 'To post, message people, use dating, or access inbox, first create an account with your Gmail address or phone number and set a password.'
                : 'Login with your Gmail address or phone number and password to continue.'}
            </p>
          </div>
          <button className="ghost-btn" onClick={onClose}>✕</button>
        </div>

        <div className="form-stack">
          {isSignupMode && (
            <input type="text" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} placeholder="Full Name" />
          )}
          <input type="text" value={authForm.emailOrPhone} onChange={(e) => setAuthForm({ ...authForm, emailOrPhone: e.target.value })} placeholder="Enter your Gmail address or phone number" />
          <input type="password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} placeholder="Password" />
          {isSignupMode && (
            <input type="password" value={authForm.confirmPassword} onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })} placeholder="Confirm Password" />
          )}
          <button onClick={onSubmit} className="primary-btn full-btn">{isSignupMode ? 'Create Account' : 'Login'}</button>
          <button className="ghost-btn full-btn">{isSignupMode ? 'Create with Gmail' : 'Login with Gmail'}</button>
          <button className="ghost-btn full-btn">{isSignupMode ? 'Create with Phone Number' : 'Login with Phone Number'}</button>
          <button className="text-link" onClick={() => setIsSignupMode(!isSignupMode)}>
            {isSignupMode ? 'Already have an account? Login' : 'New here? Create an account'}
          </button>
        </div>
      </div>
    </div>
  );
}
