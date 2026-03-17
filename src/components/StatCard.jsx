export default function StatCard({ icon, value, label, change, color }) {
  return (
    <div className="stat-card">
      {/* icon */}
      <div className="stat-icon" style={{ background: color }}>
        {icon}
      </div>

      {/* change badge */}
      {change && (
        <div className={`stat-badge ${change.startsWith("-") ? "down" : "up"}`}>
          {change}
        </div>
      )}

      {/* content */}
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
