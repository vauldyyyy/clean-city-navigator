interface BinStatusBadgeProps {
  status: 'pending' | 'in-progress' | 'cleared' | 'missed';
}

const labels: Record<string, string> = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  cleared: 'Cleared',
  missed: 'Missed',
};

const classes: Record<string, string> = {
  pending: 'status-pending',
  'in-progress': 'status-progress',
  cleared: 'status-cleared',
  missed: 'status-pending',
};

const BinStatusBadge = ({ status }: BinStatusBadgeProps) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${classes[status]}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${status === 'cleared' ? 'bg-success' : status === 'in-progress' ? 'bg-warning' : 'bg-destructive'} animate-pulse-dot`} />
    {labels[status]}
  </span>
);

export default BinStatusBadge;
