import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import {
  User,
  Package,
  Calendar,
  Lock,
  Settings,
  ChevronRight,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../../services/api";
const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("orders"); // 'orders', 'profile', 'settings'
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, ordersRes] = await Promise.all([
          api.get('/profile'),
          api.get('/orders/myorders')
        ]);
        setProfileData(profileRes.data);
        setOrders(ordersRes.data);
      } catch (err) {
        console.error('Failed to fetch data', err);
        setError(err.response?.data?.message || 'Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchData();
    } else {
      setLoading(false);
      setError('No user data. Please login.');
    }
  }, [user]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const response = await api.put('/profile/password', { oldPassword, newPassword });
      if (response.data.success) {
        toast.success(response.data.message);
        setOldPassword('');
        setNewPassword('');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-20 flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-20 flex flex-col items-center justify-center text-center px-4">
        <User className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Oops! Something went wrong.</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{error || 'No user data found.'}</p>
        {!user && <a href="/login" className="btn-primary">Go to Login</a>}
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">My Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Manage your account, orders, and preferences</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar / Tabs */}
          <div className="md:w-1/4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden sticky top-24 transition-colors duration-300">
              {/* User Mini Profile */}
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-blue-600 dark:from-blue-900/20 dark:to-blue-900/20 text-center">
                <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4 shadow-sm border border-blue-100 dark:border-blue-800/50">
                  <User className="h-10 w-10" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white truncate">{user?.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                {user?.role === 'admin' && (
                  <span className="inline-block mt-3 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-sm">
                    Admin Access
                  </span>
                )}
              </div>
              {/* Navigation */}
              <nav className="p-3 space-y-1">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'orders'
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center">
                    <Package className="h-5 w-5 mr-3" /> Order History
                  </div>
                  {activeTab === 'orders' && <ChevronRight className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'profile'
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center">
                    <User className="h-5 w-5 mr-3" /> Account Details
                  </div>
                  {activeTab === 'profile' && <ChevronRight className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                    activeTab === 'settings'
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center">
                    <Settings className="h-5 w-5 mr-3" /> Security Settings
                  </div>
                  {activeTab === 'settings' && <ChevronRight className="h-4 w-4" />}
                </button>
              </nav>
            </div>
          </div>
          {/* Main Content Area */}
          <div className="md:w-3/4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden min-h-[500px] transition-colors duration-300">
              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="animate-fade-in">
                  <div className="p-6 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                      <Package className="h-6 w-6 text-blue-500 mr-2" /> My Orders
                    </h2>
                    <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 py-1 px-3 rounded-full text-sm font-bold">
                      {orders.length} Total
                    </span>
                  </div>
                  {loading ? (
                    <div className="p-6 space-y-6">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 flex gap-4 h-32">
                          <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-lg h-full"></div>
                          <div className="flex-1 py-2 flex flex-col justify-between">
                            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/3"></div>
                            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/4"></div>
                            <div className="h-6 bg-gray-200 dark:bg-gray-600 rounded w-1/5 self-end"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="p-16 text-center">
                      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package className="h-10 w-10 text-gray-400 dark:text-gray-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No orders yet</h3>
                      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">When you place an order, it will appear here. Start exploring our premium collection.</p>
                      <a href="/products" className="btn-primary inline-flex py-3 px-8 rounded-xl">Start Shopping</a>
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                      {orders.map((order) => (
                        <li key={order._id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                          <div className="flex flex-col sm:flex-row justify-between mb-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm">
                            <div>
                              <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-1">Order #{order._id.substring(0, 8).toUpperCase()}</p>
                              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                <Calendar className="h-4 w-4 mr-1.5" />
                                {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                              </div>
                            </div>
                            <div className="mt-4 sm:mt-0 flex flex-col items-end justify-center">
                              <p className="text-xl font-black text-gray-900 dark:text-white mb-1">${order.totalPrice.toFixed(2)}</p>
                              <span className={`px-3 py-1 text-xs font-bold rounded-full ${order.isDelivered ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                                {order.isDelivered ? 'Delivered' : 'Processing'}
                              </span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider text-xs">Items in order</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {order.orderItems.map((item, index) => (
                                <div key={index} className="flex items-center bg-gray-50 dark:bg-gray-900 rounded-lg p-3 border border-gray-100 dark:border-gray-700">
                                  <img src={item.image} alt={item.name} className="h-14 w-14 object-cover rounded-md border border-gray-200 dark:border-gray-600 mr-3" />
                                  <div className="flex-1 min-w-0">
                                    <p className="font-bold text-gray-900 dark:text-white truncate text-sm mb-1">{item.name}</p>
                                    <div className="flex justify-between items-center text-xs">
                                      <span className="text-gray-500 dark:text-gray-400">Qty: <span className="font-medium text-gray-900 dark:text-white">{item.qty}</span></span>
                                      <span className="font-medium text-gray-900 dark:text-white">${(item.price * item.qty).toFixed(2)}</span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              {/* Profile Details Tab */}
              {activeTab === 'profile' && (
                <div className="animate-fade-in p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">Account Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Personal Info</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-gray-400 dark:text-gray-500 block mb-1">Full Name</label>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{profileData?.name || user?.name}</p>
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 dark:text-gray-500 block mb-1">Email Address</label>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{profileData?.email || user?.email}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Account Status</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-gray-400 dark:text-gray-500 block mb-1">Role</label>
                          <p className="text-lg font-bold text-gray-900 dark:text-white capitalize">{user?.role}</p>
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 dark:text-gray-500 block mb-1">Member Since</label>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{new Date(profileData?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="animate-fade-in p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-gray-700 flex items-center">
                    <Lock className="h-6 w-6 text-blue-500 mr-2" /> Security Settings
                  </h2>
                  <div className="max-w-md">
                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-4">Change Password</h3>
                      <form onSubmit={handlePasswordChange} className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                          <input type="password" required className="w-full bg-white dark:bg-gray-800 text-sm p-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-white transition-all outline-none" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder="Enter current password" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                          <input type="password" required className="w-full bg-white dark:bg-gray-800 text-sm p-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-white transition-all outline-none" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" />
                        </div>
                        <button type="submit" disabled={isUpdating || !oldPassword || !newPassword} className="w-full py-3 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-md shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed">
                          {isUpdating ? 'Updating Security...' : 'Update Password'}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
