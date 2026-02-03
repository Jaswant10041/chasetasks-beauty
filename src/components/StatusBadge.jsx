/**
 * Status Badge Component
 * Displays task status with appropriate styling
 */
function StatusBadge({ status }) {
  const statusConfig = {
    open: {
      label: 'Open',
      className: 'bg-green-100 text-green-800',
    },
    accepted: {
      label: 'Accepted',
      className: 'bg-blue-100 text-blue-800',
    },
    completed: {
      label: 'Pending Confirmation',
      className: 'bg-yellow-100 text-yellow-800',
    },
    confirmed: {
      label: 'Confirmed',
      className: 'bg-purple-100 text-purple-800',
    },
    cancelled: {
      label: 'Cancelled',
      className: 'bg-red-100 text-red-800',
    },
  };

  const config = statusConfig[status] || statusConfig.open;

  return (
    <span className={`badge ${config.className}`}>
      {config.label}
    </span>
  );
}

export default StatusBadge;
