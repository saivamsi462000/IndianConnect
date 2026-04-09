export default function SectionHeader({ title, isJobs }) {
  return (
    <div className="section-header no-search">
      <div>
        <h3 className="section-title">{title}</h3>
        <p className="muted">Browse the latest community posts across the USA.</p>
        {isJobs && (
          <p className="jobs-note">Post part-time, full-time, referral, internship, and contract opportunities.</p>
        )}
      </div>
    </div>
  );
}
