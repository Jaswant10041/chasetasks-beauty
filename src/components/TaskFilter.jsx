import { HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi';

/**
 * Task Filter Component
 * Provides search and filter options for tasks
 */
function TaskFilter({ filters, onFilterChange, onSearch }) {
  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'delivery', label: 'Delivery' },
    { value: 'errands', label: 'Errands' },
    { value: 'help', label: 'Help' },
    { value: 'cleaning', label: 'Cleaning' },
    { value: 'moving', label: 'Moving' },
    { value: 'tech', label: 'Tech' },
    { value: 'tutoring', label: 'Tutoring' },
    { value: 'other', label: 'Other' },
  ];

  const statuses = [
    { value: '', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'completed', label: 'Pending Confirmation' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  const sortOptions = [
    { value: 'createdAt:desc', label: 'Newest First' },
    { value: 'createdAt:asc', label: 'Oldest First' },
    { value: 'reward:desc', label: 'Highest Reward' },
    { value: 'reward:asc', label: 'Lowest Reward' },
  ];

  const handleChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search || ''}
              onChange={(e) => handleChange('search', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="w-full lg:w-48">
          <select
            value={filters.category || ''}
            onChange={(e) => handleChange('category', e.target.value)}
            className="input"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="w-full lg:w-48">
          <select
            value={filters.status || ''}
            onChange={(e) => handleChange('status', e.target.value)}
            className="input"
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="w-full lg:w-48">
          <select
            value={`${filters.sortBy || 'createdAt'}:${filters.order || 'desc'}`}
            onChange={(e) => {
              const [sortBy, order] = e.target.value.split(':');
              onFilterChange({ ...filters, sortBy, order });
            }}
            className="input"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default TaskFilter;
