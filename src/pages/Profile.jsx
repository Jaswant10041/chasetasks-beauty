import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlinePencil,
  HiOutlineLockClosed,
  HiOutlineClipboardList,
  HiOutlineClipboardCheck,
} from 'react-icons/hi';

/**
 * Profile Page
 * User profile management
 */
function Profile() {
  const { user, updateProfile, changePassword } = useAuth();
  const { fetchStats, stats } = useTask();

  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    name: '',
    phone: '',
    location: '',
    bio: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        phone: user.phone || '',
        location: user.location || '',
        bio: user.bio || '',
      });
    }
    fetchStats();
  }, [user, fetchStats]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await updateProfile(profileData);
    setLoading(false);
    if (result.success) {
      setIsEditing(false);
    }
  };

  const validatePasswordForm = () => {
    const newErrors = {};

    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (!passwordData.newPassword || passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'New password must be at least 6 characters';
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!validatePasswordForm()) return;

    setLoading(true);
    const result = await changePassword({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    });
    setLoading(false);

    if (result.success) {
      setShowPasswordForm(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your account settings</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Profile Information
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn-secondary text-sm"
                  >
                    <HiOutlinePencil className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                )}
              </div>
            </div>

            <form onSubmit={handleProfileSubmit} className="p-6 space-y-4">
              {/* Name */}
              <div>
                <label className="label">Full Name</label>
                {isEditing ? (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiOutlineUser className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="name"
                      type="text"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      className="input pl-10"
                    />
                  </div>
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <HiOutlineUser className="w-5 h-5 mr-2 text-gray-400" />
                    {user?.name}
                  </p>
                )}
              </div>

              {/* Email (Read-only) */}
              <div>
                <label className="label">Email</label>
                <p className="text-gray-900 flex items-center">
                  <HiOutlineMail className="w-5 h-5 mr-2 text-gray-400" />
                  {user?.email}
                </p>
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
              </div>

              {/* Phone */}
              <div>
                <label className="label">Phone Number</label>
                {isEditing ? (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiOutlinePhone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="phone"
                      type="tel"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      className="input pl-10"
                      placeholder="Enter your phone number"
                    />
                  </div>
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <HiOutlinePhone className="w-5 h-5 mr-2 text-gray-400" />
                    {user?.phone || 'Not set'}
                  </p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="label">Location</label>
                {isEditing ? (
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiOutlineLocationMarker className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="location"
                      type="text"
                      value={profileData.location}
                      onChange={handleProfileChange}
                      className="input pl-10"
                      placeholder="Enter your location"
                    />
                  </div>
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <HiOutlineLocationMarker className="w-5 h-5 mr-2 text-gray-400" />
                    {user?.location || 'Not set'}
                  </p>
                )}
              </div>

              {/* Bio */}
              <div>
                <label className="label">Bio</label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={profileData.bio}
                    onChange={handleProfileChange}
                    className="input resize-none"
                    rows={3}
                    placeholder="Tell others about yourself..."
                  />
                ) : (
                  <p className="text-gray-900">
                    {user?.bio || 'No bio set'}
                  </p>
                )}
              </div>

              {/* Edit Actions */}
              {isEditing && (
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setProfileData({
                        name: user?.name || '',
                        phone: user?.phone || '',
                        location: user?.location || '',
                        bio: user?.bio || '',
                      });
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Password Change */}
          <div className="card mt-6">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Password</h2>
                {!showPasswordForm && (
                  <button
                    onClick={() => setShowPasswordForm(true)}
                    className="btn-secondary text-sm"
                  >
                    <HiOutlineLockClosed className="w-4 h-4 mr-1" />
                    Change Password
                  </button>
                )}
              </div>
            </div>

            {showPasswordForm ? (
              <form onSubmit={handlePasswordSubmit} className="p-6 space-y-4">
                <div>
                  <label className="label">Current Password</label>
                  <input
                    name="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className={`input ${errors.currentPassword ? 'input-error' : ''}`}
                  />
                  {errors.currentPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.currentPassword}</p>
                  )}
                </div>

                <div>
                  <label className="label">New Password</label>
                  <input
                    name="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className={`input ${errors.newPassword ? 'input-error' : ''}`}
                  />
                  {errors.newPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.newPassword}</p>
                  )}
                </div>

                <div>
                  <label className="label">Confirm New Password</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordForm(false);
                      setPasswordData({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: '',
                      });
                      setErrors({});
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6">
                <p className="text-gray-500 text-sm">
                  ••••••••••••
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Stats</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <HiOutlineClipboardList className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="ml-3 text-gray-600">Tasks Posted</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {stats?.totalPosted || 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <HiOutlineClipboardCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="ml-3 text-gray-600">Tasks Accepted</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {stats?.totalAccepted || 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-50 rounded-lg">
                    <HiOutlineClipboardCheck className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="ml-3 text-gray-600">Completed</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {user?.tasksCompleted || 0}
                </span>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Member Since</h3>
            <p className="text-gray-600">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
