import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi';
import StatusBadge from './StatusBadge';
import CategoryBadge from './CategoryBadge';

/**
 * Task Card Component
 * Displays task summary in a card format
 */
function TaskCard({ task }) {
  const formatReward = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  return (
    <Link to={`/tasks/${task._id}`} className="block">
      <div className="card hover:shadow-md transition-shadow duration-200">
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {task.title}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                by {task.createdBy?.name || 'Unknown'}
              </p>
            </div>
            <StatusBadge status={task.status} />
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {task.description}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
            <div className="flex items-center">
              <HiOutlineLocationMarker className="w-4 h-4 mr-1" />
              <span className="truncate max-w-[150px]">{task.location}</span>
            </div>
            <div className="flex items-center">
              <HiOutlineClock className="w-4 h-4 mr-1" />
              <span>{getTimeAgo(task.createdAt)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <CategoryBadge category={task.category} />
            <div className="flex items-center text-primary-600 font-semibold">
              <HiOutlineCurrencyDollar className="w-5 h-5 mr-0.5" />
              {formatReward(task.reward, task.currency)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default TaskCard;
