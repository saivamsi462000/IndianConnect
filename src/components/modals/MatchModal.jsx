export default function MatchModal({ name, onStartChat }) {
  return (
    <div className="modal-backdrop">
      <div className="match-card">
        <div className="match-emoji">🎉</div>
        <h3>It's a Match!</h3>
        <p className="muted">You and {name} liked each other.</p>
        <button className="pink-btn" onClick={onStartChat}>Start Chat</button>
      </div>
    </div>
  );
}
