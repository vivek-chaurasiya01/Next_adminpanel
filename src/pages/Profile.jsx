import { useState, useEffect, useRef } from 'react';
import { User, Mail, Shield, MapPin, Phone, Edit2, Camera, Save, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import API from '../services/api';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', mobileNumber: '' });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/auth/profile');
      if (data.success) {
        setUser(data.data);
        setFormData({
          fullName: data.data.fullName || '',
          mobileNumber: data.data.mobileNumber || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.put('/auth/profile', formData);
      if (data.success) {
        setUser(data.data);
        setIsEditing(false);
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append('profileImage', file);

    setIsUploading(true);
    try {
      const { data } = await API.put('/auth/profile', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        setUser(data.data);
        toast.success('Profile image updated successfully!');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-full">
        <div className="text-lg font-medium text-slate-500">Loading Profile...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6 flex justify-center items-center h-full">
        <div className="text-lg font-medium text-red-500">Failed to load profile. Please login again.</div>
      </div>
    );
  }

  // Handle URL based on where the backend serves static files
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001';
  const profileImageUrl = user.profileImage 
    ? `${backendUrl}${user.profileImage}` 
    : null;

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Profile</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage your personal information and account settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-sm overflow-hidden">
                {profileImageUrl ? (
                  <img src={profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={40} className="text-blue-500 dark:text-gray-300" />
                )}
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
              <button 
                onClick={() => fileInputRef.current.click()}
                disabled={isUploading}
                className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-md transition-colors"
                title="Change Profile Picture"
              >
                {isUploading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Camera size={14} />}
              </button>
            </div>
            
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{user.fullName}</h2>
            <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-4">Referral Code: {user.referralCode}</p>
            
            <div className="w-full border-t border-slate-100 dark:border-slate-700 pt-4 mt-2">
              <div className="flex justify-between items-center text-sm mb-3">
                <span className="text-slate-500 dark:text-slate-400">Status</span>
                <span className={`px-2 py-1 rounded-md font-medium text-xs ${user.accountStatus === 'Active' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
                  {user.accountStatus || 'Active'}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 dark:text-slate-400">Joined</span>
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 h-full relative">
            
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Contact Information</h3>
              {!isEditing ? (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Edit2 size={16} /> Edit Profile
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({ fullName: user.fullName || '', mobileNumber: user.mobileNumber || '' });
                  }}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 font-medium bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <X size={16} /> Cancel
                </button>
              )}
            </div>
            
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</label>
                    <input 
                      type="text" 
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
                  >
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
                    <User size={18} className="text-slate-500 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">Full Name</p>
                    <p className="font-medium text-slate-900 dark:text-white">{user.fullName}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-slate-500 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">Email Address</p>
                    <p className="font-medium text-slate-900 dark:text-white">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-slate-500 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">Mobile Number</p>
                    <p className="font-medium text-slate-900 dark:text-white">{user.mobileNumber || 'Not provided'}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
                    <Shield size={18} className="text-slate-500 dark:text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">Referral Code</p>
                    <p className="font-medium text-slate-900 dark:text-white font-mono">{user.referralCode}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
