export const StatCard = ({ label, value, color }) => (
  <div className="bg-card rounded-2xl p-4 border border-ink/8 text-center">
    <div className={`font-display font-bold text-3xl mb-0.5 ${color}`}>{value}</div>
    <div className="text-xs text-muted font-body uppercase tracking-wider">{label}</div>
  </div>
);
