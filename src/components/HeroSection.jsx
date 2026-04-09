import LogoBlock from './LogoBlock';

export default function HeroSection({ logo, logoError, onLogoError, heroStats, quickPostForm, setQuickPostForm, currentUser, onCreatePost }) {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-brand-row">
            <LogoBlock logo={logo} logoError={logoError} onLogoError={onLogoError} size="hero" />
            <div>
              <h2 className="hero-title">One trusted network for Indians across the USA.</h2>
            </div>
          </div>

          <p className="hero-highlight">
            Find housing, rides, jobs, events, dating, and trusted connections.
            <br />
            Built for Indian students, professionals, families, and new arrivals across the USA.
          </p>

          <div className="hero-stats">
            {heroStats.map((item) => (
              <div key={item.title} className="stat-card">
                <div className="stat-number">{item.title}</div>
                <div className="stat-label">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-post-card">
          <div className="notice warning">
            Explore the website freely. Create an account only when you want to publish a post,
            message someone, use the inbox, or access dating features.
          </div>

          {currentUser ? (
            <div className="notice success">
              Logged in as {currentUser.name} • {currentUser.emailOrPhone}
            </div>
          ) : (
            <div className="notice info">Frontend demo only — auth and posting are shown as UI flows.</div>
          )}

          <h3 className="card-title">Quick Post</h3>
          <p className="muted">Add accurate location details so other users can find you more easily.</p>

          <div className="form-stack">
            <select value={quickPostForm.category} onChange={(e) => setQuickPostForm({ ...quickPostForm, category: e.target.value })}>
              <option>Accommodation</option>
              <option>Rides</option>
              <option>Marketplace</option>
              <option>Jobs</option>
              <option>Events</option>
            </select>
            <input value={quickPostForm.title} onChange={(e) => setQuickPostForm({ ...quickPostForm, title: e.target.value })} placeholder="Title" />
            <textarea value={quickPostForm.description} onChange={(e) => setQuickPostForm({ ...quickPostForm, description: e.target.value })} placeholder="Describe what you need or want to post" rows="4" />
            <input value={quickPostForm.address} onChange={(e) => setQuickPostForm({ ...quickPostForm, address: e.target.value })} placeholder="Street Address" />
            <div className="address-grid">
              <input value={quickPostForm.city} onChange={(e) => setQuickPostForm({ ...quickPostForm, city: e.target.value })} placeholder="City" />
              <input value={quickPostForm.state} onChange={(e) => setQuickPostForm({ ...quickPostForm, state: e.target.value })} placeholder="State" />
            </div>
            <input value={quickPostForm.zipCode} onChange={(e) => setQuickPostForm({ ...quickPostForm, zipCode: e.target.value })} placeholder="ZIP Code" />
            <button onClick={onCreatePost} className="publish-btn">Publish Post</button>
          </div>
        </div>
      </div>
    </section>
  );
}
