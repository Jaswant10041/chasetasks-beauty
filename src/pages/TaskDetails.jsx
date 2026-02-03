import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { StatusBadge, CategoryBadge, LoadingSpinner, ConfirmModal } from '../components';
import {
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineCurrencyDollar,
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineCalendar,
  HiOutlineFlag,
  HiArrowLeft,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineTrash,
} from 'react-icons/hi';

/**
 * Task Details Page
 * Shows full task information with actions
 */
function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    currentTask: task,
    loading,
    fetchTask,
    acceptTask,
    completeTask,
    confirmTask,
    cancelTask,
    deleteTask,
  } = useTask();

  const [actionLoading, setActionLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    fetchTask(id);
  }, [id, fetchTask]);

  const formatReward = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isCreator = task?.createdBy?._id === user?._id;
  const isAcceptor = task?.acceptedBy?._id === user?._id;

  const handleAccept = async () => {
    setActionLoading(true);
    await acceptTask(id);
    setActionLoading(false);
  };

  const handleComplete = async () => {
    setActionLoading(true);
    await completeTask(id);
    setActionLoading(false);
  };

  const handleConfirm = async () => {
    setActionLoading(true);
    await confirmTask(id);
    setActionLoading(false);
  };

  const handleCancel = async () => {
    setActionLoading(true);
    await cancelTask(id);
    setShowCancelModal(false);
    setActionLoading(false);
  };

  const handleDelete = async () => {
    setActionLoading(true);
    const result = await deleteTask(id);
    if (result.success) {
      navigate('/my-tasks');
    }
    setActionLoading(false);
    setShowDeleteModal(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">Task not found</h2>
        <Link to="/dashboard" className="text-primary-600 hover:text-primary-700 mt-2 inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <HiArrowLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Task Header Card */}
          <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={task.status} />
                  <CategoryBadge category={task.category} />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Reward</p>
                <p className="text-2xl font-bold text-primary-600">
                  {formatReward(task.reward, task.currency)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center">
                <HiOutlineLocationMarker className="w-4 h-4 mr-1" />
                {task.location}
              </div>
              <div className="flex items-center">
                <HiOutlineClock className="w-4 h-4 mr-1" />
                Posted {formatDate(task.createdAt)}
              </div>
              {task.deadline && (
                <div className="flex items-center">
                  <HiOutlineCalendar className="w-4 h-4 mr-1" />
                  Deadline: {formatDate(task.deadline)}
                </div>
              )}
              <div className="flex items-center">
                <HiOutlineFlag className="w-4 h-4 mr-1 capitalize" />
                {task.priority} priority
              </div>
            </div>

            <div className="prose prose-gray max-w-none">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
            </div>
          </div>

          {/* Task Timeline */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Timeline</h3>
            <div className="space-y-4">
              <TimelineItem
                title="Task Created"
                date={task.createdAt}
                completed={true}
              />
              <TimelineItem
                title="Task Accepted"
                date={task.acceptedAt}
                completed={!!task.acceptedAt}
                user={task.acceptedBy?.name}
              />
              <TimelineItem
                title="Marked as Completed"
                date={task.completedAt}
                completed={!!task.completedAt}
              />
              <TimelineItem
                title="Completion Confirmed"
                date={task.confirmedAt}
                completed={!!task.confirmedAt}
                isLast
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Action Buttons */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
            
            {/* Show accept button for open tasks (not own task) */}
            {task.status === 'open' && !isCreator && (
              <button
                onClick={handleAccept}
                disabled={actionLoading}
                className="btn-primary w-full mb-3"
              >
                <HiOutlineCheckCircle className="w-5 h-5 mr-2" />
                Accept This Task
              </button>
            )}

            {/* Show complete button for acceptor when task is accepted */}
            {task.status === 'accepted' && isAcceptor && (
              <button
                onClick={handleComplete}
                disabled={actionLoading}
                className="btn-success w-full mb-3"
              >
                <HiOutlineCheckCircle className="w-5 h-5 mr-2" />
                Mark as Completed
              </button>
            )}

            {/* Show confirm button for creator when task is completed */}
            {task.status === 'completed' && isCreator && (
              <button
                onClick={handleConfirm}
                disabled={actionLoading}
                className="btn-success w-full mb-3"
              >
                <HiOutlineCheckCircle className="w-5 h-5 mr-2" />
                Confirm Completion
              </button>
            )}

            {/* Show cancel button for creator (if not confirmed) */}
            {isCreator && !['confirmed', 'cancelled'].includes(task.status) && (
              <button
                onClick={() => setShowCancelModal(true)}
                disabled={actionLoading}
                className="btn-secondary w-full mb-3"
              >
                <HiOutlineXCircle className="w-5 h-5 mr-2" />
                Cancel Task
              </button>
            )}

            {/* Show delete button for creator (if open) */}
            {isCreator && task.status === 'open' && (
              <button
                onClick={() => setShowDeleteModal(true)}
                disabled={actionLoading}
                className="btn-danger w-full"
              >
                <HiOutlineTrash className="w-5 h-5 mr-2" />
                Delete Task
              </button>
            )}

            {/* Payment reminder for confirmed tasks */}
            {task.status === 'confirmed' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-green-800">
                  <strong>✓ Task Completed!</strong><br />
                  Please arrange payment of {formatReward(task.reward, task.currency)} offline.
                </p>
              </div>
            )}

            {/* Status messages */}
            {task.status === 'open' && isCreator && (
              <p className="text-sm text-gray-500 mt-4">
                Waiting for someone to accept your task...
              </p>
            )}

            {task.status === 'accepted' && isCreator && (
              <p className="text-sm text-gray-500 mt-4">
                {task.acceptedBy?.name} is working on your task.
              </p>
            )}

            {task.status === 'completed' && isAcceptor && (
              <p className="text-sm text-gray-500 mt-4">
                Waiting for the task creator to confirm completion.
              </p>
            )}
          </div>

          {/* Posted By Card */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Posted By</h3>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-semibold text-lg">
                  {task.createdBy?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-3">
                <p className="font-medium text-gray-900">{task.createdBy?.name}</p>
                <p className="text-sm text-gray-500">{task.createdBy?.location || 'Location not set'}</p>
              </div>
            </div>
            {(isAcceptor || task.status === 'confirmed') && (
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <HiOutlineMail className="w-4 h-4 mr-2" />
                  {task.createdBy?.email}
                </div>
                {task.createdBy?.phone && (
                  <div className="flex items-center text-gray-600">
                    <HiOutlinePhone className="w-4 h-4 mr-2" />
                    {task.createdBy?.phone}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Accepted By Card */}
          {task.acceptedBy && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accepted By</h3>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-semibold text-lg">
                    {task.acceptedBy?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">{task.acceptedBy?.name}</p>
                  <p className="text-sm text-gray-500">
                    Accepted on {formatDate(task.acceptedAt)}
                  </p>
                </div>
              </div>
              {(isCreator || task.status === 'confirmed') && (
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <HiOutlineMail className="w-4 h-4 mr-2" />
                    {task.acceptedBy?.email}
                  </div>
                  {task.acceptedBy?.phone && (
                    <div className="flex items-center text-gray-600">
                      <HiOutlinePhone className="w-4 h-4 mr-2" />
                      {task.acceptedBy?.phone}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
      />

      {/* Cancel Modal */}
      <ConfirmModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={handleCancel}
        title="Cancel Task"
        message="Are you sure you want to cancel this task? The person who accepted it will be notified."
        confirmLabel="Cancel Task"
        variant="danger"
      />
    </div>
  );
}

/**
 * Timeline Item Component
 */
function TimelineItem({ title, date, completed, user, isLast }) {
  return (
    <div className="flex">
      <div className="flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full ${completed ? 'bg-green-500' : 'bg-gray-300'}`} />
        {!isLast && (
          <div className={`w-0.5 h-full ${completed ? 'bg-green-500' : 'bg-gray-300'}`} />
        )}
      </div>
      <div className="ml-4 pb-4">
        <p className={`font-medium ${completed ? 'text-gray-900' : 'text-gray-400'}`}>
          {title}
        </p>
        {date && (
          <p className="text-sm text-gray-500">
            {new Date(date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
            {user && ` • ${user}`}
          </p>
        )}
      </div>
    </div>
  );
}

export default TaskDetails;
