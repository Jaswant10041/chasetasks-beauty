import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { TaskCard, TaskFilter, Pagination, EmptyState, LoadingSpinner } from '../components';
import {
  HiOutlinePlusCircle,
  HiOutlineClipboardList,
  HiOutlineClipboardCheck,
  HiOutlineTrendingUp,
} from 'react-icons/hi';

/**
 * Dashboard Page
 * Main task feed with filters and stats
 */
function Dashboard() {
  const { user } = useAuth();
  const { tasks, pagination, loading, fetchTasks, fetchStats, stats } = useTask();
  const [filters, setFilters] = useState({
    status: 'open',
    category: '',
    search: '',
    sortBy: 'createdAt',
    order: 'desc',
  });

  useEffect(() => {
    fetchTasks(filters);
    fetchStats();
  }, [fetchTasks, fetchStats, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (page) => {
    fetchTasks({ ...filters, page });
  };

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Find tasks to help with or post your own tasks
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tasks Posted</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.totalPosted || 0}
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <HiOutlineClipboardList className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tasks Accepted</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.totalAccepted || 0}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <HiOutlineClipboardCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {(stats?.accepted?.confirmed || 0) + (stats?.posted?.confirmed || 0)}
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <HiOutlineTrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-4">
          <Link 
            to="/tasks/create" 
            className="flex items-center justify-between h-full group"
          >
            <div>
              <p className="text-sm text-gray-500">New Task</p>
              <p className="text-lg font-semibold text-primary-600 group-hover:text-primary-700">
                Post Now →
              </p>
            </div>
            <div className="p-3 bg-primary-600 rounded-lg group-hover:bg-primary-700 transition-colors">
              <HiOutlinePlusCircle className="w-6 h-6 text-white" />
            </div>
          </Link>
        </div>
      </div>

      {/* Filter Section */}
      <TaskFilter
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={() => fetchTasks(filters)}
      />

      {/* Task List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : tasks.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6">
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      ) : (
        <EmptyState
          title="No tasks found"
          description="Try adjusting your filters or be the first to post a task!"
          action={() => window.location.href = '/tasks/create'}
          actionLabel="Post a Task"
        />
      )}
    </div>
  );
}

export default Dashboard;
