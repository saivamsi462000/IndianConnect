export default function DatingSection({ profile, onDislike, onLike, onEditProfile, onUpgrade, currentUser }) {
  return (
    <div className="dating-page">
      <div className="dating-premium-banner">
        <div>
          <div className="premium-label">Dating Premium</div>
          <h3 className="premium-price">$9.99/month</h3>
          <p className="premium-copy">Premium dating includes better visibility, profile highlights, and secure conversations.</p>
        </div>
        <div className="premium-right">
          <div className="encryption-badge">End-to-end encrypted</div>
          <button className="premium-subscribe-btn" onClick={onUpgrade}>Upgrade to Premium</button>
        </div>
      </div>

      <div className="dating-layout">
        <div className="dating-profile-card">
          <h4>Your Dating Profile</h4>
          <p className="muted">{currentUser?.name || 'Sai Vamsi'}, 24 • Indian community member in the USA</p>
          <div className="dating-security-box">
            <div className="security-title">Private and secure</div>
            <div className="security-text">Dating chats are protected with end-to-end encryption for safer communication.</div>
          </div>
          <button onClick={onEditProfile} className="pink-btn full-btn">Edit Profile</button>
        </div>

        <div className="dating-swipe-card">
          <img src={profile.image} alt={profile.name} className="dating-image" />
          <div className="dating-content">
            <h4>{profile.name}, {profile.age}</h4>
            <p className="dating-role">{profile.role}</p>
            <p className="muted">{profile.bio}</p>
          </div>
          <div className="dating-actions">
            <button onClick={onDislike}>❌</button>
            <button onClick={onLike}>❤️</button>
          </div>
        </div>
      </div>
    </div>
  );
}
