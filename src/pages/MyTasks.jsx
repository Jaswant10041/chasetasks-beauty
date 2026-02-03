import { useState, useEffect } from 'react';
import { useTask } from '../context/TaskContext';
import { TaskCard, LoadingSpinner, EmptyState } from '../components';
import { HiOutlineClipboardList, HiOutlineClipboardCheck } from 'react-icons/hi';

/**
 * My Tasks Page
 * Shows tasks posted and accepted by the current user
 */
function MyTasks() {
  const [activeTab, setActiveTab] = useState('posted');
  const [statusFilter, setStatusFilter] = useState('');
  const {
    myPostedTasks,
    myAcceptedTasks,
    loading,
    fetchMyPostedTasks,
    fetchMyAcceptedTasks,
  } = useTask();

  useEffect(() => {
    if (activeTab === 'posted') {
      fetchMyPostedTasks({ status: statusFilter || undefined });
    } else {
      fetchMyAcceptedTasks({ status: statusFilter || undefined });
    }
  }, [activeTab, statusFilter, fetchMyPostedTasks, fetchMyAcceptedTasks]);

  const tasks = activeTab === 'posted' ? myPostedTasks : myAcceptedTasks;

  const tabs = [
    { id: 'posted', label: 'Tasks I Posted', icon: HiOutlineClipboardList },
    { id: 'accepted', label: 'Tasks I Accepted', icon: HiOutlineClipboardCheck },
  ];

  const statuses = [
    { value: '', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'completed', label: 'Pending Confirmation' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
        <p className="text-gray-600 mt-1">
          Manage tasks you've posted or accepted
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setStatusFilter('');
              }}
              className={`flex items-center px-4 py-2 border-b-2 -mb-px transition-colors
                ${activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              <tab.icon className="w-5 h-5 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input w-full sm:w-48"
        >
          {statuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={activeTab === 'posted' ? HiOutlineClipboardList : HiOutlineClipboardCheck}
          title={activeTab === 'posted' ? 'No tasks posted yet' : 'No tasks accepted yet'}
          description={
            activeTab === 'posted'
              ? 'Create your first task to get help from the community!'
              : 'Browse available tasks and accept one to get started!'
          }
          action={() => window.location.href = activeTab === 'posted' ? '/tasks/create' : '/dashboard'}
          actionLabel={activeTab === 'posted' ? 'Create a Task' : 'Browse Tasks'}
        />
      )}
    </div>
  );
}

export default MyTasks;
