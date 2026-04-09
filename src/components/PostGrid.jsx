export default function PostGrid({ posts, onMessage }) {
  return (
    <div className="post-grid">
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-top">
            <div>
              <h4>{post.title}</h4>
              <p className="post-subtitle">{post.subtitle}</p>
            </div>
            <div className="post-pill">New</div>
          </div>

          <div className="post-meta">
            <div>📍 {post.location}</div>
            <div>👤 Posted by {post.user}</div>
          </div>

          <div className="post-actions">
            <button onClick={onMessage} className="message-btn">Message</button>
            <button className="ghost-btn">Save</button>
          </div>
        </div>
      ))}
    </div>
  );
}
