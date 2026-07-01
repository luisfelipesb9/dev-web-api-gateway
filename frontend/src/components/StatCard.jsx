export default function StatCard({ label, value, loading }) {
  return (
    <div className={`stat-card${loading ? ' loading' : ''}`}>
      <div className="stat-label">{label}</div>
      {loading ? (
        <div className="stat-number" />
      ) : (
        <div className="stat-number">{value}</div>
      )}
    </div>
  );
}
