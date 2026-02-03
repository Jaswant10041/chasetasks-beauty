import { HiOutlineClipboardList } from 'react-icons/hi';

/**
 * Empty State Component
 * Displays when there are no items to show
 */
function EmptyState({ 
  icon: Icon = HiOutlineClipboardList,
  title = 'No items found',
  description = 'Try adjusting your filters or create something new.',
  action,
  actionLabel,
}) {
  return (
    <div className="text-center py-12">
      <Icon className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-4 text-lg font-medium text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">{description}</p>
      {action && actionLabel && (
        <div className="mt-6">
          <button onClick={action} className="btn-primary">
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export default EmptyState;
