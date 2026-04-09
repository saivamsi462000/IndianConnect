import LogoBlock from './LogoBlock';

export default function Navbar({ logo, logoError, onLogoError, navItems, activeTab, setActiveTab, totalUnread, currentUser, onInbox, onLogin, onLogout, onCreatePost }) {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="brand-wrap">
          <LogoBlock logo={logo} logoError={logoError} onLogoError={onLogoError} size="nav" />
          <div>
            <h1 className="brand-title">DesiConnect</h1>
            <p className="brand-subtitle">Trusted Indian community platform • USA</p>
          </div>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={activeTab === item.key ? 'nav-link active' : 'nav-link'}
              onClick={() => setActiveTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button onClick={onInbox} className="ghost-btn inbox-btn">
            Inbox
            {totalUnread > 0 && <span className="badge">{totalUnread}</span>}
          </button>
          {currentUser ? (
            <button onClick={onLogout} className="ghost-btn">Logout</button>
          ) : (
            <button onClick={onLogin} className="ghost-btn">Login</button>
          )}
          <button onClick={onCreatePost} className="primary-btn">Create Post</button>
        </div>
      </div>
    </nav>
  );
}
