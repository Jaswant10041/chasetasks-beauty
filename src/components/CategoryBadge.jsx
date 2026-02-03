import {
  HiOutlineTruck,
  HiOutlineShoppingBag,
  HiOutlineHand,
  HiOutlineSparkles,
  HiOutlineCube,
  HiOutlineDesktopComputer,
  HiOutlineAcademicCap,
  HiOutlineDotsHorizontal,
} from 'react-icons/hi';

/**
 * Category Badge Component
 * Displays task category with icon and styling
 */
function CategoryBadge({ category, showLabel = true }) {
  const categoryConfig = {
    delivery: {
      label: 'Delivery',
      icon: HiOutlineTruck,
      className: 'bg-orange-50 text-orange-700',
    },
    errands: {
      label: 'Errands',
      icon: HiOutlineShoppingBag,
      className: 'bg-pink-50 text-pink-700',
    },
    help: {
      label: 'Help',
      icon: HiOutlineHand,
      className: 'bg-blue-50 text-blue-700',
    },
    cleaning: {
      label: 'Cleaning',
      icon: HiOutlineSparkles,
      className: 'bg-teal-50 text-teal-700',
    },
    moving: {
      label: 'Moving',
      icon: HiOutlineCube,
      className: 'bg-indigo-50 text-indigo-700',
    },
    tech: {
      label: 'Tech',
      icon: HiOutlineDesktopComputer,
      className: 'bg-purple-50 text-purple-700',
    },
    tutoring: {
      label: 'Tutoring',
      icon: HiOutlineAcademicCap,
      className: 'bg-green-50 text-green-700',
    },
    other: {
      label: 'Other',
      icon: HiOutlineDotsHorizontal,
      className: 'bg-gray-50 text-gray-700',
    },
  };

  const config = categoryConfig[category] || categoryConfig.other;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${config.className}`}>
      <Icon className="w-3.5 h-3.5 mr-1" />
      {showLabel && config.label}
    </span>
  );
}

export default CategoryBadge;
