export default function DatingProfileModal({ onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Edit Dating Profile</h3>
          <button className="ghost-btn" onClick={onClose}>✕</button>
        </div>
        <div className="form-stack">
          <input placeholder="Your Name" />
          <input placeholder="Age" />
          <select>
            <option>Profession / Current Status</option>
            <option>Student</option>
            <option>Working Professional</option>
            <option>Intern</option>
            <option>Business Owner</option>
            <option>Other</option>
          </select>
          <select>
            <option>Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Prefer not to say</option>
          </select>
          <select>
            <option>Looking For</option>
            <option>Friendship</option>
            <option>Dating</option>
            <option>Serious Relationship</option>
          </select>
          <input placeholder="City / State" />
          <div className="upload-box">
            <div>Upload dating profile photos</div>
            <p className="muted small">Add up to 5 photos to make your dating profile more attractive.</p>
            <input type="file" multiple accept="image/*" />
          </div>
          <textarea rows="4" placeholder="Write a short bio" />
          <input placeholder="Interests (comma separated)" />
          <button className="pink-btn full-btn">Save Profile</button>
        </div>
      </div>
    </div>
  );
}
