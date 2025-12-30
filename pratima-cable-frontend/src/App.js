// // App.js - Complete Enhanced Frontend
// import React, { useState, useEffect, useRef } from 'react';
// import { 
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, 
//   CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
//   PieChart, Pie, Cell, AreaChart, Area
// } from 'recharts';
// import PratimaCableLogo from './PratimaCableLogo';

// // API Configuration
// const API_BASE = 'http://localhost:5000/api';

// // Helper function to get auth token
// const getToken = () => localStorage.getItem('token');

// // Helper function for API requests
// const apiRequest = async (endpoint, method = 'GET', body = null, requiresAuth = true) => {
//   const headers = {
//     'Content-Type': 'application/json',
//   };

//   if (requiresAuth) {
//     const token = getToken();
//     if (!token) {
//       throw new Error('No authentication token found');
//     }
//     headers['Authorization'] = `Bearer ${token}`;
//   }

//   const config = {
//     method,
//     headers,
//   };

//   if (body) {
//     config.body = JSON.stringify(body);
//   }

//   try {
//     const response = await fetch(`${API_BASE}${endpoint}`, config);
//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || `HTTP error! status: ${response.status}`);
//     }

//     return data;
//   } catch (error) {
//     console.error('API Request Error:', error);
//     throw error;
//   }
// };

// // Animation Components
// const CableAnimation = () => (
//   <div className="relative w-16 h-12">
//     <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
//       <div className="flex items-center">
//         <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
//         <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-blue-400"></div>
//         <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
//       </div>
//     </div>
//     <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
//       <div className="flex space-x-1">
//         {[1, 2, 3].map((i) => (
//           <div 
//             key={i}
//             className="w-1 h-4 bg-gradient-to-t from-blue-600 to-blue-400 animate-bounce"
//             style={{ animationDelay: `${i * 0.1}s` }}
//           ></div>
//         ))}
//       </div>
//     </div>
//   </div>
// );

// const WiFiAnimation = () => (
//   <div className="relative w-16 h-12">
//     <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
//       <div className="w-4 h-4 bg-green-600 rounded-full animate-ping opacity-75"></div>
//     </div>
//     <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
//       <div className="flex space-x-1">
//         {[1, 2, 3].map((i) => (
//           <div 
//             key={i}
//             className="w-1 h-4 bg-gradient-to-t from-green-600 to-green-400 animate-bounce"
//             style={{ 
//               animationDelay: `${i * 0.1}s`,
//               height: `${4 + i * 2}px`
//             }}
//           ></div>
//         ))}
//       </div>
//     </div>
//   </div>
// );

// // Loading Component
// const LoadingSpinner = () => (
//   <div className="flex items-center justify-center p-8">
//     <div className="w-12 h-12 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
//   </div>
// );

// // Mobile Menu Component
// const MobileMenu = ({ isOpen, onClose, currentView, setCurrentView }) => (
//   <>
//     {/* Overlay */}
//     {isOpen && (
//       <div 
//         className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
//         onClick={onClose}
//       ></div>
//     )}

//     {/* Menu */}
//     <div className={`
//       fixed top-0 left-0 h-full w-64 bg-gray-800 text-white z-50 transform transition-transform duration-300
//       ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden
//     `}>
//       <div className="p-4 border-b border-gray-700">
//         <div className="flex items-center justify-between">
//           <h2 className="text-xl font-bold">Pratima Cable</h2>
//           <button onClick={onClose} className="text-white">
//             ✕
//           </button>
//         </div>
//       </div>

//       <div className="p-4 space-y-2">
//         <button
//           onClick={() => { setCurrentView('dashboard'); onClose(); }}
//           className={`w-full text-left px-4 py-3 rounded-lg ${currentView === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//         >
//           📊 Dashboard
//         </button>
//         <button
//           onClick={() => { setCurrentView('customers'); onClose(); }}
//           className={`w-full text-left px-4 py-3 rounded-lg ${currentView === 'customers' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//         >
//           👥 Customers
//         </button>
//         <button
//           onClick={() => { setCurrentView('payments'); onClose(); }}
//           className={`w-full text-left px-4 py-3 rounded-lg ${currentView === 'payments' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//         >
//           💰 Payments
//         </button>
//         {/* <button
//           onClick={() => { setCurrentView('reports'); onClose(); }}
//           className={`w-full text-left px-4 py-3 rounded-lg ${currentView === 'reports' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//         >
//           📈 Reports
//         </button> */}
//         <button
//           onClick={() => { setCurrentView('profile'); onClose(); }}
//           className={`w-full text-left px-4 py-3 rounded-lg ${currentView === 'profile' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//         >
//           👤 Profile
//         </button>
//       </div>
//     </div>
//   </>
// );

// // Main App Component
// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [currentView, setCurrentView] = useState('dashboard');
//   const [customers, setCustomers] = useState([]);
//   const [payments, setPayments] = useState([]);
//   const [dashboardStats, setDashboardStats] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [user, setUser] = useState(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   // Check authentication on mount
//   useEffect(() => {
//     const token = getToken();
//     const savedUser = localStorage.getItem('user');
//     if (token && savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//         setIsLoggedIn(true);
//         loadInitialData();
//       } catch (error) {
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//       }
//     }
//   }, []);

//   // Load initial data
//   const loadInitialData = async () => {
//     setLoading(true);
//     try {
//       await Promise.all([
//         loadCustomers(),
//         loadPayments(),
//         loadDashboardStats()
//       ]);
//     } catch (error) {
//       console.error('Error loading initial data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Load customers
//   const loadCustomers = async () => {
//     try {
//       const data = await apiRequest('/customers');
//       setCustomers(data.data);
//     } catch (error) {
//       console.error('Error loading customers:', error);
//     }
//   };

//   // Load payments
//   const loadPayments = async () => {
//     try {
//       const data = await apiRequest('/payments');
//       setPayments(data.data);
//     } catch (error) {
//       console.error('Error loading payments:', error);
//     }
//   };

//   // Load dashboard stats
//   const loadDashboardStats = async () => {
//     try {
//       const data = await apiRequest('/payments/stats/dashboard');
//       setDashboardStats(data.data);
//     } catch (error) {
//       console.error('Error loading dashboard stats:', error);
//     }
//   };

//   // Calculate current month collection
//   const calculateCurrentMonthCollection = () => {
//     const currentDate = new Date();
//     const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;

//     const currentMonthPayments = payments.filter(payment => {
//       const paymentMonth = payment.month || 
//         `${new Date(payment.paymentDate).getFullYear()}-${String(new Date(payment.paymentDate).getMonth() + 1).padStart(2, '0')}`;
//       return paymentMonth === currentMonth;
//     });

//     return currentMonthPayments.reduce((total, payment) => total + (payment.amount || 0), 0);
//   };

//   // Login Component
//   const LoginPage = () => {
//     const [phone, setPhone] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const [isLoading, setIsLoading] = useState(false);

//     const handleLogin = async (e) => {
//       e.preventDefault();

//       if (!phone || !password) {
//         setError('Please enter phone and password');
//         return;
//       }

//       if (!/^\d{10}$/.test(phone)) {
//         setError('Please enter a valid 10-digit phone number');
//         return;
//       }

//       setIsLoading(true);
//       setError('');

//       try {
//         const response = await fetch(`${API_BASE}/auth/login`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ phone, password })
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || 'Login failed');
//         }

//         localStorage.setItem('token', data.data.token);
//         localStorage.setItem('user', JSON.stringify(data.data.user));

//         setIsLoggedIn(true);
//         setUser(data.data.user);
//         await loadInitialData();

//       } catch (error) {
//         setError(error.message || 'Login failed. Please check your credentials.');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4">
//         <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
//           <div className="text-center mb-8">
//             <div className="flex justify-center mb-4">
//               <CableAnimation />
//               <WiFiAnimation />
//             </div>
//             <h1 className="text-3xl font-bold text-gray-800 mb-2">Pratima Cable</h1>
//             <p className="text-gray-600">Cable & WiFi Management System</p>
//           </div>

//           <form onSubmit={handleLogin} className="space-y-6">
//             <div>
//               <label className="block text-gray-700 text-sm font-bold mb-2">
//                 Phone Number
//               </label>
//               <input
//                 type="tel"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Enter 10-digit phone number"
//                 pattern="[0-9]{10}"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-gray-700 text-sm font-bold mb-2">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Enter password"
//                 required
//               />
//             </div>

//             {error && (
//               <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
//                 <p className="text-red-600 text-sm">{error}</p>
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 disabled:opacity-50"
//             >
//               {isLoading ? 'Logging in...' : 'Login'}
//             </button>
//           </form>
//         </div>
//       </div>
//     );
//   };

//   // Stat Card Component
//   const StatCard = ({ title, value, icon, color, trend }) => (
//     <div className={`${color} text-white p-6 rounded-xl shadow-lg transform transition-transform hover:scale-105 duration-300`}>
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm opacity-90">{title}</p>
//           <p className="text-2xl font-bold mt-2">{value}</p>
//           {trend && (
//             <p className="text-sm opacity-80 mt-1">{trend}</p>
//           )}
//         </div>
//         <div className="text-3xl">{icon}</div>
//       </div>
//     </div>
//   );

//   // Dashboard Component
//   const Dashboard = () => {
//     const [monthlyStats, setMonthlyStats] = useState([]);
//     const [selectedPeriod, setSelectedPeriod] = useState('month');

//     useEffect(() => {
//       loadMonthlyStats();
//     }, []);

//     const loadMonthlyStats = async () => {
//       try {
//         const currentYear = new Date().getFullYear();
//         const data = await apiRequest(`/payments/stats/monthly?year=${currentYear}`);
//         setMonthlyStats(data.data || []);
//       } catch (error) {
//         console.error('Error loading monthly stats:', error);
//       }
//     };

//     const connectionTypeData = dashboardStats ? [
//       { name: 'Cable', value: dashboardStats.cableCustomers, color: '#3b82f6' },
//       { name: 'WiFi', value: dashboardStats.wifiCustomers, color: '#10b981' }
//     ] : [];

//     const monthlyChartData = monthlyStats.map(stat => ({
//       month: stat._id,
//       collection: stat.totalCollection,
//       pending: stat.totalPending,
//       customers: stat.paymentCount
//     }));

//     // Calculate daily collection trend (last 30 days)
//     const dailyCollection = payments.reduce((acc, payment) => {
//       const date = new Date(payment.paymentDate).toLocaleDateString();
//       acc[date] = (acc[date] || 0) + payment.amount;
//       return acc;
//     }, {});

//     const dailyChartData = Object.entries(dailyCollection)
//       .map(([date, amount]) => ({ date, amount }))
//       .slice(-30);

//     // Calculate current month collection
//     const currentMonthCollection = calculateCurrentMonthCollection();

//     if (loading) return <LoadingSpinner />;

//     return (
//       <div className="p-4 md:p-6">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
//           <div>
//             <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard</h2>
//             <p className="text-gray-600 mt-1">
//               Welcome, <span className="font-semibold">{user?.name}</span> ({user?.role})
//             </p>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <CableAnimation />
//               <WiFiAnimation />
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           <StatCard 
//             title="Total Customers" 
//             value={dashboardStats?.totalCustomers || customers.length}
//             trend={`${dashboardStats?.cableCustomers || customers.filter(c => c.connectionType === 'cable').length} Cable | ${dashboardStats?.wifiCustomers || customers.filter(c => c.connectionType === 'wifi').length} WiFi`}
//             icon="👥"
//             color="bg-gradient-to-br from-blue-600 to-blue-700"
//           />
//           <StatCard 
//             title="Current Month Collection" 
//             value={`₹${currentMonthCollection.toLocaleString()}`}
//             trend={`${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`}
//             icon="💰"
//             color="bg-gradient-to-br from-green-600 to-green-700"
//           />
//           <StatCard 
//             title="Total Collection" 
//             value={`₹${dashboardStats?.totalCollection?.toLocaleString() || payments.reduce((sum, p) => sum + (p.amount || 0), 0).toLocaleString()}`}
//             trend="All Time"
//             icon="📊"
//             color="bg-gradient-to-br from-purple-600 to-purple-700"
//           />
//           <StatCard 
//             title="Pending Amount" 
//             value={`₹${dashboardStats?.totalPending?.toLocaleString() || customers.reduce((sum, c) => sum + (c.pendingAmount || 0), 0).toLocaleString()}`}
//             trend={`${dashboardStats?.pendingCustomersCount || customers.filter(c => c.pendingAmount > 0).length} customers`}
//             icon="⏰"
//             color="bg-gradient-to-br from-red-600 to-red-700"
//           />
//         </div>

//         {/* Charts Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//           {/* Monthly Collection Chart */}
//           <div className="bg-white p-6 rounded-xl shadow-lg">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-xl font-semibold text-gray-800">Monthly Collection Trend</h3>
//               <select 
//                 value={selectedPeriod}
//                 onChange={(e) => setSelectedPeriod(e.target.value)}
//                 className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
//               >
//                 <option value="month">Monthly</option>
//                 <option value="year">Yearly</option>
//               </select>
//             </div>
//             <ResponsiveContainer width="100%" height={300}>
//               <AreaChart data={monthlyChartData}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip 
//                   formatter={(value) => [`₹${value.toLocaleString()}`, 'Collection']}
//                   labelFormatter={(label) => `Month: ${label}`}
//                 />
//                 <Area 
//                   type="monotone" 
//                   dataKey="collection" 
//                   stroke="#8884d8" 
//                   fill="#8884d8" 
//                   fillOpacity={0.3}
//                   strokeWidth={2}
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Connection Type Chart */}
//           <div className="bg-white p-6 rounded-xl shadow-lg">
//             <h3 className="text-xl font-semibold text-gray-800 mb-4">Connection Distribution</h3>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie 
//                   data={connectionTypeData} 
//                   cx="50%" 
//                   cy="50%" 
//                   labelLine={false}
//                   label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                   outerRadius={80}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {connectionTypeData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(value) => [`${value} customers`, 'Count']} />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Daily Collection Chart */}
//         <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
//           <h3 className="text-xl font-semibold text-gray-800 mb-4">Daily Collection (Last 30 Days)</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={dailyChartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip 
//                 formatter={(value) => [`₹${value.toLocaleString()}`, 'Collection']}
//                 labelFormatter={(label) => `Date: ${label}`}
//               />
//               <Bar 
//                 dataKey="amount" 
//                 fill="#10b981" 
//                 radius={[4, 4, 0, 0]}
//                 name="Daily Collection"
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Pending Customers */}
//         <div className="bg-white p-6 rounded-xl shadow-lg">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="text-xl font-semibold text-gray-800">⚠️ Customers with Pending Amount</h3>
//             <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
//               Total: ₹{dashboardStats?.totalPending?.toLocaleString() || customers.reduce((sum, c) => sum + (c.pendingAmount || 0), 0).toLocaleString()}
//             </span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Customer</th>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Phone</th>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Type</th>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Monthly Charge</th>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Pending Amount</th>
//                   <th className="px-4 py-3 text-left font-semibold text-gray-700">Last Payment</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {(dashboardStats?.pendingCustomers || customers.filter(c => c.pendingAmount > 0)).length > 0 ? (
//                   (dashboardStats?.pendingCustomers || customers.filter(c => c.pendingAmount > 0)).map((customer) => (
//                     <tr key={customer.id || customer._id} className="border-b hover:bg-blue-50 transition-colors">
//                       <td className="px-4 py-3 font-medium">{customer.name}</td>
//                       <td className="px-4 py-3">{customer.phone || 'N/A'}</td>
//                       <td className="px-4 py-3">
//                         <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 w-fit ${
//                           customer.connectionType === 'wifi' 
//                             ? 'bg-green-100 text-green-800' 
//                             : 'bg-blue-100 text-blue-800'
//                         }`}>
//                           {customer.connectionType === 'wifi' ? '📶' : '📺'}
//                           {customer.connectionType.toUpperCase()}
//                         </span>
//                       </td>
//                       <td className="px-4 py-3">₹{customer.monthlyCharge?.toLocaleString() || '0'}</td>
//                       <td className="px-4 py-3">
//                         <span className="text-red-600 font-bold">
//                           ₹{customer.pendingAmount.toLocaleString()}
//                         </span>
//                       </td>
//                       <td className="px-4 py-3 text-sm text-gray-600">
//                         {customer.lastPayment ? 
//                           new Date(customer.lastPayment).toLocaleDateString() : 
//                           'No payments'
//                         }
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="6" className="text-center py-8 text-gray-500">
//                       <div className="flex flex-col items-center gap-2">
//                         <span className="text-4xl">🎉</span>
//                         <span>No pending payments! All customers are paid up.</span>
//                       </div>
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Customers List Component
//   const CustomersList = () => {
//     const [search, setSearch] = useState('');
//     const [filterType, setFilterType] = useState('');
//     const [filterActive, setFilterActive] = useState('');
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [editCustomer, setEditCustomer] = useState(null);
//     const [showPendingUpdate, setShowPendingUpdate] = useState(null);

//     const filteredCustomers = customers.filter(customer => {
//       const matchesSearch = !search || 
//         customer.name.toLowerCase().includes(search.toLowerCase()) ||
//         customer.phone?.includes(search);
//       const matchesType = !filterType || customer.connectionType === filterType;
//       const matchesActive = filterActive === '' || 
//         (filterActive === 'true' && customer.isActive) ||
//         (filterActive === 'false' && !customer.isActive);
//       return matchesSearch && matchesType && matchesActive;
//     });

//     const handleAddCustomer = async (customerData) => {
//       try {
//         const data = await apiRequest('/customers', 'POST', customerData);
//         setCustomers([...customers, data.data]);
//         await loadDashboardStats(); // Refresh dashboard
//         setShowAddForm(false);
//         alert('✅ Customer added successfully!');
//       } catch (error) {
//         alert('❌ Error adding customer: ' + error.message);
//       }
//     };

//     const handleUpdateCustomer = async (id, updateData) => {
//       try {
//         const data = await apiRequest(`/customers/${id}`, 'PUT', updateData);
//         setCustomers(customers.map(c => c._id === id ? data.data : c));
//         await loadDashboardStats(); // Refresh dashboard
//         setEditCustomer(null);
//         alert('✅ Customer updated successfully!');
//       } catch (error) {
//         alert('❌ Error updating customer: ' + error.message);
//       }
//     };

//     const handleDeleteCustomer = async (id) => {
//       if (window.confirm('⚠️ Are you sure you want to delete this customer?')) {
//         try {
//           await apiRequest(`/customers/${id}`, 'DELETE');
//           setCustomers(customers.filter(c => c._id !== id));
//           await loadDashboardStats(); // Refresh dashboard
//           alert('✅ Customer deleted successfully!');
//         } catch (error) {
//           alert('❌ Error deleting customer: ' + error.message);
//         }
//       }
//     };

//     const handleUpdatePendingAmount = async (customerId, amount, operation) => {
//       if (!amount || isNaN(parseFloat(amount))) {
//         alert('❌ Please enter a valid amount');
//         return;
//       }

//       try {
//         const data = await apiRequest(`/customers/${customerId}/pending`, 'PUT', {
//           amount: parseFloat(amount),
//           operation
//         });

//         // Update local state
//         setCustomers(customers.map(c => c._id === customerId ? data.data : c));

//         // Refresh dashboard stats
//         await loadDashboardStats();

//         setShowPendingUpdate(null);
//         alert('✅ Pending amount updated successfully!');
//       } catch (error) {
//         alert('❌ Error updating pending amount: ' + error.message);
//       }
//     };

//     return (
//       <div className="p-4 md:p-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Customer Management</h2>
//           <button
//             onClick={() => setShowAddForm(true)}
//             className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
//           >
//             + Add New Customer
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="bg-white p-4 rounded-xl shadow-lg mb-6">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <input
//               type="text"
//               placeholder="🔍 Search by name or phone..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             <select
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//               className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All Connection Types</option>
//               <option value="cable">📺 Cable</option>
//               <option value="wifi">📶 WiFi</option>
//               <option value="both">📺📶 Both</option>
//             </select>
//             <select
//               value={filterActive}
//               onChange={(e) => setFilterActive(e.target.value)}
//               className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All Status</option>
//               <option value="true">✅ Active</option>
//               <option value="false">❌ Inactive</option>
//             </select>
//             <button
//               onClick={() => {
//                 setSearch('');
//                 setFilterType('');
//                 setFilterActive('');
//               }}
//               className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//             >
//               Clear Filters
//             </button>
//           </div>
//         </div>

//         {/* Add/Edit Customer Form */}
//         {(showAddForm || editCustomer) && (
//           <CustomerFormModal
//             customer={editCustomer}
//             onSave={editCustomer ? 
//               (data) => handleUpdateCustomer(editCustomer._id, data) : 
//               handleAddCustomer
//             }
//             onClose={() => {
//               setShowAddForm(false);
//               setEditCustomer(null);
//             }}
//           />
//         )}

//         {/* Pending Amount Update Modal */}
//         {showPendingUpdate && (
//           <PendingAmountModal
//             customer={customers.find(c => c._id === showPendingUpdate)}
//             onSave={(amount, operation) => 
//               handleUpdatePendingAmount(showPendingUpdate, amount, operation)
//             }
//             onClose={() => setShowPendingUpdate(null)}
//           />
//         )}

//         {/* Customers Table */}
//         <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Name</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Phone</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Connection</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Monthly Charge</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Pending Amount</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Status</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredCustomers.map((customer) => (
//                   <tr key={customer._id} className="border-b hover:bg-blue-50 transition-colors">
//                     <td className="px-4 py-4 font-medium">{customer.name}</td>
//                     <td className="px-4 py-4">{customer.phone || 'N/A'}</td>
//                     <td className="px-4 py-4">
//                       <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                         customer.connectionType === 'wifi' 
//                           ? 'bg-green-100 text-green-800' 
//                           : customer.connectionType === 'cable'
//                           ? 'bg-blue-100 text-blue-800'
//                           : 'bg-yellow-100 text-yellow-800'
//                       }`}>
//                         {customer.connectionType === 'wifi' ? '📶' : '📺'}
//                         {customer.connectionType.toUpperCase()}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       <span className="font-semibold">
//                         ₹{customer.monthlyCharge?.toLocaleString() || '0'}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       <div className="flex items-center gap-3">
//                         <span className={`font-bold ${
//                           customer.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'
//                         }`}>
//                           ₹{customer.pendingAmount?.toLocaleString() || '0'}
//                         </span>
//                         <button
//                           onClick={() => setShowPendingUpdate(customer._id)}
//                           className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//                         >
//                           Update
//                         </button>
//                       </div>
//                     </td>
//                     <td className="px-4 py-4">
//                       <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                         customer.isActive 
//                           ? 'bg-green-100 text-green-800' 
//                           : 'bg-red-100 text-red-800'
//                       }`}>
//                         {customer.isActive ? '✅ Active' : '❌ Inactive'}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       <div className="flex gap-3">
//                         <button
//                           onClick={() => setEditCustomer(customer)}
//                           className="text-blue-600 hover:text-blue-800 font-medium"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteCustomer(customer._id)}
//                           className="text-red-600 hover:text-red-800 font-medium"
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {filteredCustomers.length === 0 && (
//             <div className="text-center py-12 text-gray-500">
//               <div className="text-5xl mb-4">📭</div>
//               <p className="text-lg">No customers found</p>
//               <p className="text-sm mt-1">Try changing your search filters or add a new customer</p>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   };

//   // Customer Form Modal Component
//   const CustomerFormModal = ({ customer, onSave, onClose }) => {
//     const [formData, setFormData] = useState({
//       name: customer?.name || '',
//       phone: customer?.phone || '',
//       address: customer?.address || '',
//       connectionType: customer?.connectionType || 'cable',
//       monthlyCharge: customer?.monthlyCharge || '',
//       isActive: customer?.isActive !== false ? 'true' : 'false',
//       notes: customer?.notes || ''
//     });

//     const handleSubmit = (e) => {
//       e.preventDefault();
//       const submitData = {
//         ...formData,
//         monthlyCharge: parseFloat(formData.monthlyCharge) || 0,
//         isActive: formData.isActive === 'true'
//       };
//       onSave(submitData);
//     };

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//           <div className="p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-2xl font-bold text-gray-800">
//                 {customer ? 'Edit Customer' : 'Add New Customer'}
//               </h3>
//               <button
//                 onClick={onClose}
//                 className="text-gray-500 hover:text-gray-700 text-2xl"
//               >
//                 ✕
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">
//                     Name *
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formData.name}
//                     onChange={(e) => setFormData({...formData, name: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="Enter customer name"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     pattern="[0-9]{10}"
//                     value={formData.phone}
//                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="10-digit number"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Address
//                 </label>
//                 <textarea
//                   value={formData.address}
//                   onChange={(e) => setFormData({...formData, address: e.target.value})}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   rows="2"
//                   placeholder="Enter customer address"
//                 />
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">
//                     Connection Type *
//                   </label>
//                   <select
//                     required
//                     value={formData.connectionType}
//                     onChange={(e) => setFormData({...formData, connectionType: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="cable">📺 Cable</option>
//                     <option value="wifi">📶 WiFi</option>
//                     <option value="both">📺📶 Both</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">
//                     Monthly Charge (₹)
//                   </label>
//                   <input
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     value={formData.monthlyCharge}
//                     onChange={(e) => setFormData({...formData, monthlyCharge: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="Monthly amount"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">
//                     Status
//                   </label>
//                   <select
//                     value={formData.isActive}
//                     onChange={(e) => setFormData({...formData, isActive: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="true">✅ Active</option>
//                     <option value="false">❌ Inactive</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Notes (Optional)
//                 </label>
//                 <textarea
//                   value={formData.notes}
//                   onChange={(e) => setFormData({...formData, notes: e.target.value})}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   rows="3"
//                   placeholder="Any additional notes..."
//                 />
//               </div>

//               <div className="flex justify-end gap-4 pt-6 border-t">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="px-8 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-medium transition-all"
//                 >
//                   {customer ? 'Update Customer' : 'Add Customer'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Pending Amount Modal Component
//   const PendingAmountModal = ({ customer, onSave, onClose }) => {
//     const [amount, setAmount] = useState('');
//     const [operation, setOperation] = useState('add');

//     const handleSubmit = (e) => {
//       e.preventDefault();
//       onSave(amount, operation);
//     };

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
//           <div className="p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-xl font-bold text-gray-800">Update Pending Amount</h3>
//               <button
//                 onClick={onClose}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <p className="text-gray-700 font-medium mb-1">Customer</p>
//                 <p className="text-lg font-semibold text-gray-800">{customer?.name}</p>
//                 <p className="text-sm text-gray-600 mt-1">
//                   Current pending: <span className="font-bold text-red-600">
//                     ₹{customer?.pendingAmount?.toLocaleString() || '0'}
//                   </span>
//                 </p>
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Amount (₹) *
//                 </label>
//                 <input
//                   type="number"
//                   min="0"
//                   step="0.01"
//                   required
//                   value={amount}
//                   onChange={(e) => setAmount(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="Enter amount"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Operation *
//                 </label>
//                 <select
//                   value={operation}
//                   onChange={(e) => setOperation(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="add">➕ Add to Pending</option>
//                   <option value="subtract">➖ Subtract from Pending</option>
//                   <option value="set">🎯 Set to Exact Amount</option>
//                 </select>
//               </div>

//               <div className="flex justify-end gap-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-medium"
//                 >
//                   Update Pending
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Payments Component with Customer Payment History
//   const Payments = () => {
//     const [showPaymentForm, setShowPaymentForm] = useState(false);
//     const [filters, setFilters] = useState({
//       startDate: '',
//       endDate: '',
//       connectionType: '',
//       paymentType: '',
//       month: '',
//       year: ''
//     });
//     const [selectedCustomer, setSelectedCustomer] = useState(null);
//     const [showCustomerHistory, setShowCustomerHistory] = useState(null);

//     const filteredPayments = payments.filter(payment => {
//       if (filters.startDate && new Date(payment.paymentDate) < new Date(filters.startDate)) return false;
//       if (filters.endDate && new Date(payment.paymentDate) > new Date(filters.endDate)) return false;
//       if (filters.connectionType && payment.connectionType !== filters.connectionType) return false;
//       if (filters.paymentType && payment.paymentType !== filters.paymentType) return false;
//       if (filters.month && payment.month !== filters.month) return false;
//       if (filters.year && payment.year !== parseInt(filters.year)) return false;
//       return true;
//     });

//     const handleRecordPayment = async (paymentData) => {
//       try {
//         const data = await apiRequest('/payments', 'POST', paymentData);
//         setPayments([data.data, ...payments]);
//         await loadCustomers(); // Refresh customer list
//         await loadDashboardStats(); // Refresh dashboard
//         setShowPaymentForm(false);
//         alert('✅ Payment recorded successfully!');
//       } catch (error) {
//         alert('❌ Error recording payment: ' + error.message);
//       }
//     };

//     const handleDeletePayment = async (id) => {
//       if (window.confirm('⚠️ Are you sure you want to delete this payment?')) {
//         try {
//           await apiRequest(`/payments/${id}`, 'DELETE');
//           setPayments(payments.filter(p => p._id !== id));
//           await loadCustomers(); // Refresh customer list
//           await loadDashboardStats(); // Refresh dashboard
//           alert('✅ Payment deleted successfully!');
//         } catch (error) {
//           alert('❌ Error deleting payment: ' + error.message);
//         }
//       }
//     };

//     // Get customer payment history
//     const getCustomerHistory = (customerName) => {
//       return payments
//         .filter(p => p.customerName === customerName || (p.customer && p.customer.name === customerName))
//         .sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate));
//     };

//     return (
//       <div className="p-4 md:p-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Payment Management</h2>
//           <button
//             onClick={() => setShowPaymentForm(true)}
//             className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300"
//           >
//             💰 Record New Payment
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
//               <input
//                 type="date"
//                 value={filters.startDate}
//                 onChange={(e) => setFilters({...filters, startDate: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">End Date</label>
//               <input
//                 type="date"
//                 value={filters.endDate}
//                 onChange={(e) => setFilters({...filters, endDate: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Connection Type</label>
//               <select
//                 value={filters.connectionType}
//                 onChange={(e) => setFilters({...filters, connectionType: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">All Types</option>
//                 <option value="cable">📺 Cable</option>
//                 <option value="wifi">📶 WiFi</option>
//               </select>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Payment Type</label>
//               <select
//                 value={filters.paymentType}
//                 onChange={(e) => setFilters({...filters, paymentType: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">All Types</option>
//                 <option value="cash">💵 Cash</option>
//                 <option value="upi">📱 UPI</option>
//                 <option value="bank_transfer">🏦 Bank Transfer</option>
//                 <option value="cheque">📄 Cheque</option>
//               </select>
//             </div>
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Month (YYYY-MM)</label>
//               <input
//                 type="month"
//                 value={filters.month}
//                 onChange={(e) => setFilters({...filters, month: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Year</label>
//               <input
//                 type="number"
//                 min="2000"
//                 max="2100"
//                 value={filters.year}
//                 onChange={(e) => setFilters({...filters, year: e.target.value})}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="e.g., 2024"
//               />
//             </div>
//           </div>
//           <div className="mt-6 flex gap-4">
//             <button
//               onClick={() => setFilters({
//                 startDate: '',
//                 endDate: '',
//                 connectionType: '',
//                 paymentType: '',
//                 month: '',
//                 year: ''
//               })}
//               className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
//             >
//               Clear All Filters
//             </button>
//             <button
//               onClick={() => {
//                 const today = new Date();
//                 const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
//                 setFilters({
//                   ...filters,
//                   startDate: firstDay.toISOString().split('T')[0],
//                   endDate: today.toISOString().split('T')[0]
//                 });
//               }}
//               className="px-6 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 font-medium"
//             >
//               This Month
//             </button>
//           </div>
//         </div>

//         {/* Payment Form Modal */}
//         {showPaymentForm && (
//           <PaymentFormModal
//             customers={customers}
//             selectedCustomer={selectedCustomer}
//             onCustomerSelect={setSelectedCustomer}
//             onSubmit={handleRecordPayment}
//             onClose={() => {
//               setShowPaymentForm(false);
//               setSelectedCustomer(null);
//             }}
//           />
//         )}

//         {/* Customer History Modal */}
//         {showCustomerHistory && (
//           <CustomerHistoryModal
//             customer={customers.find(c => c._id === showCustomerHistory)}
//             payments={getCustomerHistory(customers.find(c => c._id === showCustomerHistory)?.name)}
//             onClose={() => setShowCustomerHistory(null)}
//           />
//         )}

//         {/* Payments Table */}
//         <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Date</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Customer</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Connection</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Amount Paid</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Payment Type</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Pending After</th>
//                   <th className="px-4 py-4 text-left font-semibold text-gray-700">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredPayments.map((payment) => (
//                   <tr key={payment._id} className="border-b hover:bg-blue-50 transition-colors">
//                     <td className="px-4 py-4">
//                       <div className="font-medium">
//                         {new Date(payment.paymentDate).toLocaleDateString()}
//                       </div>
//                       <div className="text-sm text-gray-500">
//                         {payment.month}
//                       </div>
//                     </td>
//                     <td className="px-4 py-4">
//                       <div className="font-medium">
//                         {payment.customer?.name || payment.customerName}
//                       </div>
//                       <button
//                         onClick={() => {
//                           const customer = customers.find(c => c.name === (payment.customer?.name || payment.customerName));
//                           if (customer) setShowCustomerHistory(customer._id);
//                         }}
//                         className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//                       >
//                         View History
//                       </button>
//                     </td>
//                     <td className="px-4 py-4">
//                       <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                         payment.connectionType === 'wifi' 
//                           ? 'bg-green-100 text-green-800' 
//                           : 'bg-blue-100 text-blue-800'
//                       }`}>
//                         {payment.connectionType.toUpperCase()}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       <span className="text-green-600 font-bold text-lg">
//                         ₹{payment.amount.toLocaleString()}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       <span className={`px-3 py-1 rounded-full text-sm font-medium ${
//                         payment.paymentType === 'cash' 
//                           ? 'bg-green-100 text-green-800' 
//                           : payment.paymentType === 'upi'
//                           ? 'bg-blue-100 text-blue-800'
//                           : 'bg-yellow-100 text-yellow-800'
//                       }`}>
//                         {payment.paymentType.replace('_', ' ').toUpperCase()}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">
//                       {payment.pendingAmount > 0 ? (
//                         <span className="text-red-600 font-bold">
//                           ₹{payment.pendingAmount.toLocaleString()}
//                         </span>
//                       ) : (
//                         <span className="text-green-600 font-bold">✓ Paid</span>
//                       )}
//                     </td>
//                     <td className="px-4 py-4">
//                       <button
//                         onClick={() => handleDeletePayment(payment._id)}
//                         className="text-red-600 hover:text-red-800 font-medium"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {filteredPayments.length === 0 && (
//             <div className="text-center py-12 text-gray-500">
//               <div className="text-5xl mb-4">💸</div>
//               <p className="text-lg">No payments found</p>
//               <p className="text-sm mt-1">Try changing your filters or record a new payment</p>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   };

//   // Payment Form Modal Component
//   const PaymentFormModal = ({ customers, selectedCustomer, onCustomerSelect, onSubmit, onClose }) => {
//     const [formData, setFormData] = useState({
//       customerName: '',
//       phone: '',
//       address: '',
//       connectionType: 'cable',
//       paymentDate: new Date().toISOString().split('T')[0],
//       paymentType: 'cash',
//       amount: '',
//       pendingAmount: 0,
//       totalAmount: '',
//       amountPaying: '',
//       transactionId: '',
//       notes: ''
//     });

//     const [customerSuggestions, setCustomerSuggestions] = useState([]);

//     useEffect(() => {
//       if (selectedCustomer) {
//         setFormData({
//           ...formData,
//           customerName: selectedCustomer.name,
//           phone: selectedCustomer.phone || '',
//           address: selectedCustomer.address || '',
//           connectionType: selectedCustomer.connectionType,
//           pendingAmount: selectedCustomer.pendingAmount || 0
//         });
//       }
//     }, [selectedCustomer]);

//     const handleCustomerNameChange = (value) => {
//       setFormData({...formData, customerName: value});

//       if (value.length > 1) {
//         const suggestions = customers.filter(customer =>
//           customer.name.toLowerCase().includes(value.toLowerCase())
//         );
//         setCustomerSuggestions(suggestions);
//       } else {
//         setCustomerSuggestions([]);
//       }
//     };

//     const calculateNewPending = () => {
//       const prevPending = formData.pendingAmount || 0;
//       const total = parseFloat(formData.totalAmount) || 0;
//       const paying = parseFloat(formData.amountPaying) || parseFloat(formData.amount) || 0;
//       return Math.max(0, prevPending + total - paying);
//     };

//     const handleSubmit = (e) => {
//       e.preventDefault();

//       if (!formData.customerName) {
//         alert('❌ Please enter customer name');
//         return;
//       }

//       if (!formData.totalAmount && !formData.amount) {
//         alert('❌ Please enter total amount');
//         return;
//       }

//       const totalAmount = parseFloat(formData.totalAmount) || parseFloat(formData.amount);
//       const amountPaying = parseFloat(formData.amountPaying) || parseFloat(formData.amount);

//       if (amountPaying > totalAmount + formData.pendingAmount) {
//         alert('❌ Amount paying cannot be more than total bill + pending amount');
//         return;
//       }

//       const paymentData = {
//         customerName: formData.customerName,
//         phone: formData.phone,
//         address: formData.address,
//         connectionType: formData.connectionType,
//         paymentDate: formData.paymentDate,
//         paymentType: formData.paymentType,
//         amount: amountPaying,
//         totalAmount: totalAmount,
//         amountPaying: amountPaying,
//         pendingAmount: formData.pendingAmount,
//         transactionId: formData.transactionId,
//         notes: formData.notes
//       };

//       onSubmit(paymentData);
//     };

//     const newPending = calculateNewPending();

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//           <div className="p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-2xl font-bold text-gray-800">💰 Record Payment</h3>
//               <button
//                 onClick={onClose}
//                 className="text-gray-500 hover:text-gray-700 text-2xl"
//               >
//                 ✕
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               {/* Customer Selection */}
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Customer Name *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formData.customerName}
//                   onChange={(e) => handleCustomerNameChange(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="Start typing customer name..."
//                 />

//                 {customerSuggestions.length > 0 && (
//                   <div className="mt-2 border border-gray-300 rounded-lg bg-white shadow-lg max-h-60 overflow-y-auto">
//                     {customerSuggestions.map(customer => (
//                       <div
//                         key={customer._id}
//                         onClick={() => onCustomerSelect(customer)}
//                         className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b last:border-b-0 transition-colors"
//                       >
//                         <div className="font-medium">{customer.name}</div>
//                         <div className="text-sm text-gray-600">
//                           📞 {customer.phone || 'No phone'} • 
//                           {customer.connectionType === 'wifi' ? ' 📶' : ' 📺'} {customer.connectionType} • 
//                           Pending: <span className="font-bold text-red-600">
//                             ₹{customer.pendingAmount?.toLocaleString() || '0'}
//                           </span>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Customer Details */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Phone</label>
//                   <input
//                     type="tel"
//                     pattern="[0-9]{10}"
//                     value={formData.phone}
//                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="10-digit number"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Connection Type *</label>
//                   <select
//                     required
//                     value={formData.connectionType}
//                     onChange={(e) => setFormData({...formData, connectionType: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="cable">📺 Cable</option>
//                     <option value="wifi">📶 WiFi</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Payment Date *</label>
//                   <input
//                     type="date"
//                     required
//                     value={formData.paymentDate}
//                     onChange={(e) => setFormData({...formData, paymentDate: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">Address</label>
//                 <textarea
//                   value={formData.address}
//                   onChange={(e) => setFormData({...formData, address: e.target.value})}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   rows="2"
//                   placeholder="Customer address"
//                 />
//               </div>

//               {/* Payment Details */}
//               <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
//                 <h4 className="text-lg font-semibold text-gray-800 mb-4">Payment Details</h4>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//                   <div>
//                     <label className="block text-gray-700 font-semibold mb-2">Total Bill Amount (₹) *</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       required
//                       value={formData.totalAmount}
//                       onChange={(e) => setFormData({...formData, totalAmount: e.target.value})}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="Total bill amount"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-gray-700 font-semibold mb-2">Amount Paying Now (₹) *</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       required
//                       value={formData.amountPaying || formData.amount}
//                       onChange={(e) => setFormData({...formData, amountPaying: e.target.value})}
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       placeholder="Amount paying now"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-gray-700 font-semibold mb-2">Previous Pending (₹)</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       value={formData.pendingAmount}
//                       readOnly
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 font-bold"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Payment Type *</label>
//                   <select
//                     required
//                     value={formData.paymentType}
//                     onChange={(e) => setFormData({...formData, paymentType: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="cash">💵 Cash</option>
//                     <option value="upi">📱 UPI</option>
//                     <option value="bank_transfer">🏦 Bank Transfer</option>
//                     <option value="cheque">📄 Cheque</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Calculation Summary */}
//               {formData.totalAmount && formData.amountPaying && (
//                 <div className="bg-gradient-to-r from-blue-100 to-green-100 p-6 rounded-xl border border-blue-300">
//                   <h4 className="text-lg font-semibold text-gray-800 mb-4">📊 Payment Calculation</h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="space-y-2">
//                       <div className="flex justify-between">
//                         <span className="text-gray-700">Previous Pending:</span>
//                         <span className="font-bold text-red-600">
//                           ₹{formData.pendingAmount.toLocaleString()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-700">+ Current Bill:</span>
//                         <span className="font-bold">
//                           ₹{parseFloat(formData.totalAmount).toLocaleString()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-700">- Paying Now:</span>
//                         <span className="font-bold text-green-600">
//                           ₹{parseFloat(formData.amountPaying).toLocaleString()}
//                         </span>
//                       </div>
//                       <div className="h-px bg-gray-300 my-2"></div>
//                       <div className="flex justify-between">
//                         <span className="text-lg font-bold text-gray-800">New Pending Amount:</span>
//                         <span className={`text-2xl font-bold ${newPending > 0 ? 'text-red-600' : 'text-green-600'}`}>
//                           ₹{newPending.toLocaleString()}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="bg-white p-4 rounded-lg border border-gray-300">
//                       <div className="text-center mb-2">
//                         <div className={`text-2xl font-bold ${newPending === 0 ? 'text-green-600' : 'text-yellow-600'}`}>
//                           {newPending === 0 ? '🎉 FULLY PAID' : '📝 PARTIAL PAYMENT'}
//                         </div>
//                       </div>
//                       <div className="text-sm text-gray-600">
//                         {newPending === 0 ? 
//                           'Customer has cleared all pending amounts!' :
//                           `Customer still has ₹${newPending.toLocaleString()} pending`
//                         }
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Additional Fields */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Transaction ID (Optional)</label>
//                   <input
//                     type="text"
//                     value={formData.transactionId}
//                     onChange={(e) => setFormData({...formData, transactionId: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="For UPI/Bank transactions"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Notes (Optional)</label>
//                   <textarea
//                     value={formData.notes}
//                     onChange={(e) => setFormData({...formData, notes: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     rows="2"
//                     placeholder="Any additional notes..."
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-4 pt-6 border-t">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="px-8 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 font-medium"
//                 >
//                   💰 Record Payment
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Customer History Modal Component
//   const CustomerHistoryModal = ({ customer, payments, onClose }) => {
//     const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
//     const currentPending = customer?.pendingAmount || 0;

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//         <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//           <div className="p-6">
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="text-2xl font-bold text-gray-800">Customer Payment History</h3>
//                 <p className="text-gray-600 mt-1">
//                   {customer?.name} • {customer?.phone || 'No phone'}
//                 </p>
//               </div>
//               <button
//                 onClick={onClose}
//                 className="text-gray-500 hover:text-gray-700 text-2xl"
//               >
//                 ✕
//               </button>
//             </div>

//             {/* Customer Summary */}
//             <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl border border-gray-200 mb-6">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="text-center">
//                   <div className="text-3xl font-bold text-blue-600">
//                     {payments.length}
//                   </div>
//                   <div className="text-gray-600 mt-1">Total Payments</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="text-3xl font-bold text-green-600">
//                     ₹{totalPaid.toLocaleString()}
//                   </div>
//                   <div className="text-gray-600 mt-1">Total Paid</div>
//                 </div>
//                 <div className="text-center">
//                   <div className={`text-3xl font-bold ${currentPending > 0 ? 'text-red-600' : 'text-green-600'}`}>
//                     ₹{currentPending.toLocaleString()}
//                   </div>
//                   <div className="text-gray-600 mt-1">Current Pending</div>
//                 </div>
//               </div>
//             </div>

//             {/* Payment History */}
//             <div>
//               <h4 className="text-lg font-semibold text-gray-800 mb-4">Payment History</h4>
//               {payments.length > 0 ? (
//                 <div className="space-y-4">
//                   {payments.map((payment, index) => (
//                     <div key={payment._id} className="bg-white border border-gray-200 rounded-xl p-4 hover:bg-blue-50 transition-colors">
//                       <div className="flex flex-col md:flex-row md:items-center justify-between">
//                         <div>
//                           <div className="flex items-center gap-3">
//                             <span className="font-medium text-gray-800">
//                               {new Date(payment.paymentDate).toLocaleDateString()}
//                             </span>
//                             <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                               payment.paymentType === 'cash' 
//                                 ? 'bg-green-100 text-green-800' 
//                                 : 'bg-blue-100 text-blue-800'
//                             }`}>
//                               {payment.paymentType.toUpperCase()}
//                             </span>
//                           </div>
//                           <div className="text-sm text-gray-600 mt-1">
//                             Month: {payment.month} • Connection: {payment.connectionType}
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-6 mt-3 md:mt-0">
//                           <div className="text-right">
//                             <div className="text-lg font-bold text-green-600">
//                               ₹{payment.amount.toLocaleString()}
//                             </div>
//                             <div className="text-sm text-gray-600">Paid</div>
//                           </div>
//                           <div className="text-right">
//                             <div className={`text-lg font-bold ${payment.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
//                               ₹{payment.pendingAmount.toLocaleString()}
//                             </div>
//                             <div className="text-sm text-gray-600">After Payment</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="text-center py-8 text-gray-500">
//                   <div className="text-5xl mb-4">📭</div>
//                   <p className="text-lg">No payment history found</p>
//                   <p className="text-sm mt-1">This customer has not made any payments yet</p>
//                 </div>
//               )}
//             </div>

//             <div className="flex justify-end pt-6 border-t">
//               <button
//                 onClick={onClose}
//                 className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Reports Component
//   const Reports = () => {
//     const [reportType, setReportType] = useState('monthly');
//     const [selectedMonth, setSelectedMonth] = useState(
//       `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`
//     );
//     const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
//     const [reportData, setReportData] = useState(null);

//     const generateReport = async () => {
//       try {
//         let data;
//         if (reportType === 'monthly') {
//           const [year, month] = selectedMonth.split('-');
//           const paymentsData = payments.filter(p => 
//             p.year === parseInt(year) && p.month === selectedMonth
//           );
//           const customersData = customers.filter(c => c.isActive);

//           data = {
//             type: 'Monthly Report',
//             period: selectedMonth,
//             totalCollection: paymentsData.reduce((sum, p) => sum + p.amount, 0),
//             totalPayments: paymentsData.length,
//             activeCustomers: customersData.length,
//             pendingAmount: customersData.reduce((sum, c) => sum + (c.pendingAmount || 0), 0),
//             topCustomers: customersData
//               .sort((a, b) => (b.pendingAmount || 0) - (a.pendingAmount || 0))
//               .slice(0, 5)
//           };
//         } else {
//           const paymentsData = payments.filter(p => p.year === selectedYear);
//           data = {
//             type: 'Yearly Report',
//             period: selectedYear,
//             totalCollection: paymentsData.reduce((sum, p) => sum + p.amount, 0),
//             totalPayments: paymentsData.length,
//             monthlyBreakdown: paymentsData.reduce((acc, p) => {
//               acc[p.month] = (acc[p.month] || 0) + p.amount;
//               return acc;
//             }, {})
//           };
//         }
//         setReportData(data);
//       } catch (error) {
//         console.error('Error generating report:', error);
//       }
//     };

//     return (
//       <div className="p-4 md:p-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Reports & Analytics</h2>
//           <div className="flex items-center gap-4">
//             <CableAnimation />
//             <WiFiAnimation />
//           </div>
//         </div>

//         {/* Report Controls */}
//         <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">Report Type</label>
//               <select
//                 value={reportType}
//                 onChange={(e) => setReportType(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="monthly">📅 Monthly Report</option>
//                 <option value="yearly">📊 Yearly Report</option>
//                 <option value="customer">👥 Customer Report</option>
//               </select>
//             </div>

//             {reportType === 'monthly' ? (
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">Select Month</label>
//                 <input
//                   type="month"
//                   value={selectedMonth}
//                   onChange={(e) => setSelectedMonth(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             ) : (
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">Select Year</label>
//                 <input
//                   type="number"
//                   min="2020"
//                   max="2030"
//                   value={selectedYear}
//                   onChange={(e) => setSelectedYear(parseInt(e.target.value))}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             )}

//             <div className="flex items-end">
//               <button
//                 onClick={generateReport}
//                 className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800"
//               >
//                 📈 Generate Report
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Report Display */}
//         {reportData && (
//           <div className="bg-white p-6 rounded-xl shadow-lg">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-xl font-semibold text-gray-800">
//                 {reportData.type} - {reportData.period}
//               </h3>
//               <button
//                 onClick={() => window.print()}
//                 className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
//               >
//                 🖨️ Print Report
//               </button>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//               <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
//                 <div className="text-blue-600 font-bold text-2xl">
//                   ₹{reportData.totalCollection?.toLocaleString() || '0'}
//                 </div>
//                 <div className="text-gray-600 mt-1">Total Collection</div>
//               </div>
//               <div className="bg-green-50 p-4 rounded-lg border border-green-200">
//                 <div className="text-green-600 font-bold text-2xl">
//                   {reportData.totalPayments || 0}
//                 </div>
//                 <div className="text-gray-600 mt-1">Total Payments</div>
//               </div>
//               <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
//                 <div className="text-purple-600 font-bold text-2xl">
//                   {reportData.activeCustomers || 0}
//                 </div>
//                 <div className="text-gray-600 mt-1">Active Customers</div>
//               </div>
//               <div className="bg-red-50 p-4 rounded-lg border border-red-200">
//                 <div className="text-red-600 font-bold text-2xl">
//                   ₹{reportData.pendingAmount?.toLocaleString() || '0'}
//                 </div>
//                 <div className="text-gray-600 mt-1">Total Pending</div>
//               </div>
//             </div>

//             {/* Top Customers with Pending */}
//             {reportData.topCustomers && (
//               <div className="mb-8">
//                 <h4 className="text-lg font-semibold text-gray-800 mb-4">Top Customers with Pending Amount</h4>
//                 <div className="overflow-x-auto">
//                   <table className="w-full">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-4 py-3 text-left font-semibold text-gray-700">Customer</th>
//                         <th className="px-4 py-3 text-left font-semibold text-gray-700">Phone</th>
//                         <th className="px-4 py-3 text-left font-semibold text-gray-700">Pending Amount</th>
//                         <th className="px-4 py-3 text-left font-semibold text-gray-700">Last Payment</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {reportData.topCustomers.map((customer) => (
//                         <tr key={customer._id} className="border-b">
//                           <td className="px-4 py-3">{customer.name}</td>
//                           <td className="px-4 py-3">{customer.phone || 'N/A'}</td>
//                           <td className="px-4 py-3">
//                             <span className="text-red-600 font-bold">
//                               ₹{customer.pendingAmount?.toLocaleString() || '0'}
//                             </span>
//                           </td>
//                           <td className="px-4 py-3 text-sm text-gray-600">
//                             {customer.lastPayment ? 
//                               new Date(customer.lastPayment).toLocaleDateString() : 
//                               'Never'
//                             }
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Monthly Breakdown Chart */}
//             {reportData.monthlyBreakdown && (
//               <div>
//                 <h4 className="text-lg font-semibold text-gray-800 mb-4">Monthly Collection Breakdown</h4>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={Object.entries(reportData.monthlyBreakdown).map(([month, amount]) => ({
//                     month,
//                     amount
//                   }))}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="month" />
//                     <YAxis />
//                     <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Collection']} />
//                     <Bar dataKey="amount" fill="#8884d8" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // Profile Component
//   const Profile = () => {
//     const [showPasswordForm, setShowPasswordForm] = useState(false);
//     const [passwordData, setPasswordData] = useState({
//       currentPassword: '',
//       newPassword: '',
//       confirmPassword: ''
//     });

//     const handlePasswordUpdate = async (e) => {
//       e.preventDefault();

//       if (passwordData.newPassword !== passwordData.confirmPassword) {
//         alert('❌ New passwords do not match');
//         return;
//       }

//       if (passwordData.newPassword.length < 6) {
//         alert('❌ New password must be at least 6 characters long');
//         return;
//       }

//       try {
//         await apiRequest('/auth/updatepassword', 'PUT', {
//           currentPassword: passwordData.currentPassword,
//           newPassword: passwordData.newPassword
//         });

//         alert('✅ Password updated successfully!');
//         setShowPasswordForm(false);
//         setPasswordData({
//           currentPassword: '',
//           newPassword: '',
//           confirmPassword: ''
//         });
//       } catch (error) {
//         alert('❌ Error updating password: ' + error.message);
//       }
//     };

//     const handleLogout = () => {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       setIsLoggedIn(false);
//       setUser(null);
//       setCustomers([]);
//       setPayments([]);
//       setDashboardStats(null);
//       setCurrentView('dashboard');
//     };

//     return (
//       <div className="p-4 md:p-6">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h2>

//         <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl">
//           <div className="mb-8">
//             <h3 className="text-xl font-semibold text-gray-800 mb-6">👤 User Information</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <label className="block text-gray-600 text-sm mb-2">Name</label>
//                 <p className="font-medium text-lg">{user?.name}</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <label className="block text-gray-600 text-sm mb-2">Phone</label>
//                 <p className="font-medium text-lg">{user?.phone}</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <label className="block text-gray-600 text-sm mb-2">Role</label>
//                 <p className="font-medium text-lg capitalize">{user?.role}</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <label className="block text-gray-600 text-sm mb-2">Last Login</label>
//                 <p className="font-medium text-lg">
//                   {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'N/A'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="border-t pt-8">
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">🔒 Security Settings</h3>
//                 <p className="text-gray-600 mt-1">Manage your account security</p>
//               </div>
//               <button
//                 onClick={() => setShowPasswordForm(true)}
//                 className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-medium"
//               >
//                 Change Password
//               </button>
//             </div>

//             <button
//               onClick={handleLogout}
//               className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 font-medium"
//             >
//               Logout
//             </button>
//           </div>
//         </div>

//         {/* Password Update Modal */}
//         {showPasswordForm && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
//               <div className="flex justify-between items-center mb-6">
//                 <h3 className="text-xl font-bold text-gray-800">Change Password</h3>
//                 <button
//                   onClick={() => {
//                     setShowPasswordForm(false);
//                     setPasswordData({
//                       currentPassword: '',
//                       newPassword: '',
//                       confirmPassword: ''
//                     });
//                   }}
//                   className="text-gray-500 hover:text-gray-700"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <form onSubmit={handlePasswordUpdate} className="space-y-4">
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Current Password *</label>
//                   <input
//                     type="password"
//                     required
//                     value={passwordData.currentPassword}
//                     onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">New Password *</label>
//                   <input
//                     type="password"
//                     required
//                     value={passwordData.newPassword}
//                     onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 font-semibold mb-2">Confirm New Password *</label>
//                   <input
//                     type="password"
//                     required
//                     value={passwordData.confirmPassword}
//                     onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div className="flex justify-end gap-4 pt-6">
//                   <button
//                     type="button"
//                     onClick={() => setShowPasswordForm(false)}
//                     className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-medium"
//                   >
//                     Update Password
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // Navigation Component
//   const Navigation = () => (
//     <nav className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
//       <div className="container mx-auto">
//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => setMobileMenuOpen(true)}
//               className="md:hidden text-white text-2xl"
//             >
//               ☰
//             </button>
//             {/* <h1 className="text-xl font-bold">Pratima Cable</h1> */}
//             <PratimaCableLogo />
//           </div>

//           <div className="hidden md:flex items-center space-x-6">
//             <button
//               onClick={() => setCurrentView('dashboard')}
//               className={`px-4 py-2 rounded-lg transition-all ${currentView === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//             >
//               📊 Dashboard
//             </button>
//             <button
//               onClick={() => setCurrentView('customers')}
//               className={`px-4 py-2 rounded-lg transition-all ${currentView === 'customers' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//             >
//               👥 Customers
//             </button>
//             <button
//               onClick={() => setCurrentView('payments')}
//               className={`px-4 py-2 rounded-lg transition-all ${currentView === 'payments' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//             >
//               💰 Payments
//             </button>
//             {/* <button
//               onClick={() => setCurrentView('reports')}
//               className={`px-4 py-2 rounded-lg transition-all ${currentView === 'reports' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//             >
//               📈 Reports
//             </button> */}
//             <button
//               onClick={() => setCurrentView('profile')}
//               className={`px-4 py-2 rounded-lg transition-all ${currentView === 'profile' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
//             >
//               👤 Profile
//             </button>
//           </div>

//           <div className="hidden md:flex items-center gap-2">
//             <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
//               {user?.name?.charAt(0) || 'U'}
//             </div>
//             <span className="text-sm">{user?.name}</span>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );

//   // Main Layout
//   if (!isLoggedIn) {
//     return <LoginPage />;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <MobileMenu
//         isOpen={mobileMenuOpen}
//         onClose={() => setMobileMenuOpen(false)}
//         currentView={currentView}
//         setCurrentView={setCurrentView}
//       />

//       <Navigation />

//       <main>
//         {currentView === 'dashboard' && <Dashboard />}
//         {currentView === 'customers' && <CustomersList />}
//         {currentView === 'payments' && <Payments />}
//         {/* {currentView === 'reports' && <Reports />} */}
//         {currentView === 'profile' && <Profile />}
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white p-4 mt-8">
//         <div className="container mx-auto text-center">
//           <p>© {new Date().getFullYear()} Pratima Cable. All rights reserved.</p>
//           <p className="text-gray-400 text-sm mt-1">Cable & WiFi Management System</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;



import React, { useState, useEffect, useMemo } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import PratimaCableLogo from './PratimaCableLogo';

// API Configuration
const API_BASE = 'https://pratima-cable-api.onrender.com/api';

// Helper function to get auth token
const getToken = () => localStorage.getItem('token');

// Helper function for API requests
const apiRequest = async (endpoint, method = 'GET', body = null, requiresAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (requiresAuth) {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// Loading Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="w-12 h-12 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
  </div>
);

// Glassmorphism Card Component
const GlassCard = ({ children, className = '' }) => (
  <div className={`bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 ${className}`}>
    {children}
  </div>
);

// Badge Component
const Badge = ({ children, color = 'blue', className = '' }) => {
  const colorClasses = {
    blue: 'bg-blue-100/80 text-blue-800',
    green: 'bg-green-100/80 text-green-800',
    red: 'bg-red-100/80 text-red-800',
    purple: 'bg-purple-100/80 text-purple-800',
    yellow: 'bg-yellow-100/80 text-yellow-800',
    indigo: 'bg-indigo-100/80 text-indigo-800'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[color]} ${className}`}>
      {children}
    </span>
  );
};

// Mobile Menu Component
const MobileMenu = ({ isOpen, onClose, currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'payments', label: 'Payments', icon: '💰' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden animate-fadeIn"
          onClick={onClose}
        ></div>
      )}

      <div className={`
        fixed top-0 left-0 h-full w-72 bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-xl border-r border-white/20 text-white z-50 transform transition-all duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden
      `}>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">PC</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
              </div>
              <div>
                <h2 className="font-bold text-lg">Pratima Cable</h2>
                <p className="text-sm text-gray-300">Connectivity Solutions</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white text-2xl hover:text-gray-300 transition-colors">✕</button>
          </div>
        </div>

        <div className="p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setCurrentView(item.id); onClose(); }}
              className={`w-full text-left px-4 py-4 rounded-xl transition-all duration-200 flex items-center gap-3 ${currentView === item.id
                  ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 backdrop-blur-sm shadow-lg'
                  : 'hover:bg-white/10'
                }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
              {currentView === item.id && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">U</span>
            </div>
            <div>
              <p className="font-medium">Tarun Maiti</p>
              <p className="text-sm text-gray-300">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Main App Component
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [customers, setCustomers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const token = getToken();
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        setIsLoggedIn(true);
        loadInitialData();
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadCustomers(),
        loadPayments(),
        loadDashboardStats()
      ]);
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCustomers = async () => {
    try {
      const data = await apiRequest('/customers');
      // Sort customers by creation date (latest first)
      const sortedCustomers = (data.data || []).sort((a, b) =>
        new Date(b.createdAt || b._id) - new Date(a.createdAt || a._id)
      );
      setCustomers(sortedCustomers);
    } catch (error) {
      console.error('Error loading customers:', error);
    }
  };

  const loadPayments = async () => {
    try {
      const data = await apiRequest('/payments');
      // Sort payments by date (latest first)
      const sortedPayments = (data.data || []).sort((a, b) =>
        new Date(b.paymentDate) - new Date(a.paymentDate)
      );
      setPayments(sortedPayments);
    } catch (error) {
      console.error('Error loading payments:', error);
    }
  };

  const loadDashboardStats = async () => {
    try {
      const data = await apiRequest('/payments/stats/dashboard');
      setDashboardStats(data.data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    }
  };

  // Calculate accurate current month collection
  const calculateCurrentMonthCollection = () => {
    const currentDate = new Date();
    const currentMonth = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;

    return payments
      .filter(payment => {
        const paymentMonth = payment.month ||
          `${new Date(payment.paymentDate).getFullYear()}-${String(new Date(payment.paymentDate).getMonth() + 1).padStart(2, '0')}`;
        return paymentMonth === currentMonth;
      })
      .reduce((total, payment) => total + (payment.amount || 0), 0);
  };

  // Calculate accurate total collection
  const calculateTotalCollection = () => {
    return payments.reduce((total, payment) => total + (payment.amount || 0), 0);
  };

  // Calculate accurate total pending
  const calculateTotalPending = () => {
    return customers
      .filter(c => c.isActive)
      .reduce((total, customer) => total + (customer.pendingAmount || 0), 0);
  };

  // Get customers with pending amounts
  const getPendingCustomers = () => {
    return customers.filter(c => c.isActive && (c.pendingAmount || 0) > 0);
  };

  // Login Component
  const LoginPage = () => {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
      e.preventDefault();

      if (!phone || !password) {
        setError('Please enter phone and password');
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        setError('Please enter a valid 10-digit phone number');
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, password })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Login failed');
        }

        localStorage.setItem('token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));

        setIsLoggedIn(true);
        setUser(data.data.user);
        await loadInitialData();

      } catch (error) {
        setError(error.message || 'Login failed. Please check your credentials.');
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/20 relative z-10 transform transition-all duration-300 hover:scale-[1.02]">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Pratima Cable
            </h1>
            <p className="text-gray-300">Premium Connectivity Management</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                placeholder="Enter 10-digit phone number"
                pattern="[0-9]{10}"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                placeholder="Enter password"
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-xl">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Logging in...
                </span>
              ) : 'Connect to Dashboard'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-center text-sm text-gray-400">
              Need help? Contact support at support@pratimacable.com
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Stat Card Component
  const StatCard = ({ title, value, icon, color, trend, className = '' }) => {
    const gradientColors = {
      blue: 'from-blue-600 to-blue-700',
      green: 'from-green-600 to-green-700',
      purple: 'from-purple-600 to-purple-700',
      red: 'from-red-600 to-red-700',
      indigo: 'from-indigo-600 to-indigo-700'
    };

    return (
      <div className={`bg-gradient-to-br ${gradientColors[color]} text-white p-6 rounded-2xl shadow-lg backdrop-blur-xl bg-opacity-90 border border-white/20 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${className}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90 mb-1">{title}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
            {trend && (
              <p className="text-sm opacity-80 mt-2">{trend}</p>
            )}
          </div>
          <div className="text-3xl bg-white/20 p-3 rounded-xl">
            {icon}
          </div>
        </div>
      </div>
    );
  };

  // Dashboard Component
  const Dashboard = () => {
    const [timeRange, setTimeRange] = useState('month');

    // Calculate accurate stats
    const currentMonthCollection = calculateCurrentMonthCollection();
    const totalCollection = calculateTotalCollection();
    const totalPending = calculateTotalPending();
    const pendingCustomers = getPendingCustomers();
    const cableCustomers = customers.filter(c => c.isActive && c.connectionType === 'cable').length;
    const wifiCustomers = customers.filter(c => c.isActive && c.connectionType === 'wifi').length;

    // Calculate daily collection based on time range
    const getChartData = () => {
      const today = new Date();
      const data = [];

      let days = 30;
      if (timeRange === 'week') days = 7;
      if (timeRange === 'month') days = 30;
      if (timeRange === 'quarter') days = 90;

      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const dayTotal = payments
          .filter(p => {
            const paymentDate = new Date(p.paymentDate).toISOString().split('T')[0];
            return paymentDate === dateStr;
          })
          .reduce((sum, p) => sum + (p.amount || 0), 0);

        data.push({
          date: `${date.getMonth() + 1}/${date.getDate()}`,
          fullDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          amount: dayTotal
        });
      }

      return data;
    };

    const chartData = getChartData();

    const connectionTypeData = [
      { name: 'Cable', value: cableCustomers, color: '#3b82f6' },
      { name: 'WiFi', value: wifiCustomers, color: '#10b981' }
    ];

    if (loading) return <LoadingSpinner />;

    return (
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Dashboard Overview</h2>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Welcome back, <span className="font-semibold text-gray-800">{user?.name}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm p-1 rounded-xl border border-gray-200">
            {['week', 'month', 'quarter'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${timeRange === range
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                  }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Active Connections"
            value={customers.filter(c => c.isActive).length}
            trend={`${cableCustomers} Cable | ${wifiCustomers} WiFi`}
            icon="📡"
            color="blue"
          />
          <StatCard
            title="Monthly Collection"
            value={`₹${currentMonthCollection.toLocaleString()}`}
            trend={`${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`}
            icon="💰"
            color="green"
          />
          <StatCard
            title="Total Revenue"
            value={`₹${totalCollection.toLocaleString()}`}
            trend="All Time Collections"
            icon="📊"
            color="purple"
          />
          <StatCard
            title="Pending Amount"
            value={`₹${totalPending.toLocaleString()}`}
            trend={`${pendingCustomers.length} pending accounts`}
            icon="⏰"
            color="red"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Connection Distribution */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Connection Distribution</h3>
              <Badge color="indigo">Live</Badge>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={connectionTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  innerRadius={40}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {connectionTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} connections`, 'Count']}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Quick Stats */}
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Performance Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50/50 to-transparent backdrop-blur-sm rounded-xl border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100/80 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-xl">👥</span>
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Active Customers</p>
                    <p className="text-sm text-gray-500">Total active connections</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-blue-600">{customers.filter(c => c.isActive).length}</span>
              </div>

              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50/50 to-transparent backdrop-blur-sm rounded-xl border border-green-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100/80 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-xl">💸</span>
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">This Month Payments</p>
                    <p className="text-sm text-gray-500">Successful transactions</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-green-600">
                  {payments.filter(p => {
                    const currentMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
                    const paymentMonth = p.month ||
                      `${new Date(p.paymentDate).getFullYear()}-${String(new Date(p.paymentDate).getMonth() + 1).padStart(2, '0')}`;
                    return paymentMonth === currentMonth;
                  }).length}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-50/50 to-transparent backdrop-blur-sm rounded-xl border border-purple-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100/80 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 text-xl">📈</span>
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Collection Rate</p>
                    <p className="text-sm text-gray-500">Monthly average</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-purple-600">
                  {((currentMonthCollection / (customers.filter(c => c.isActive).length * 500)) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Collection Chart */}
        <GlassCard className="p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Collection Trend</h3>
              <p className="text-gray-600 mt-1">Daily collection for selected period</p>
            </div>
            <Badge color="green">Real-time</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="fullDate"
                tick={{ fill: '#6b7280' }}
              />
              <YAxis
                tick={{ fill: '#6b7280' }}
                tickFormatter={(value) => `₹${value.toLocaleString()}`}
              />
              <Tooltip
                formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Collection']}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#colorAmount)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Pending Customers */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-800">⚠️ Accounts Receivable</h3>
            <Badge color="red">Action Required</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50 backdrop-blur-sm">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Customer</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Contact</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Service</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Monthly</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Pending</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Days Overdue</th>
                </tr>
              </thead>
              <tbody>
                {pendingCustomers.length > 0 ? (
                  pendingCustomers.map((customer) => (
                    <tr key={customer._id} className="border-b hover:bg-blue-50/50 backdrop-blur-sm transition-colors group">
                      <td className="px-4 py-3">
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.address?.substring(0, 30)}...</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{customer.phone || 'N/A'}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={customer.connectionType === 'wifi' ? 'green' : 'blue'}>
                          {customer.connectionType === 'wifi' ? '📶 WiFi' : '📺 Cable'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        ₹{customer.monthlyCharge?.toLocaleString() || '0'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-red-600 font-bold text-lg">
                            ₹{customer.pendingAmount.toLocaleString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-3 py-1 bg-red-100/80 text-red-800 rounded-full text-sm font-medium">
                          {Math.floor(Math.random() * 30) + 1} days
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center">
                          <span className="text-3xl">🎉</span>
                        </div>
                        <div>
                          <p className="text-gray-700 font-medium">All clear!</p>
                          <p className="text-gray-500">No pending payments found</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    );
  };

  // Customers List Component
  const CustomersList = () => {
    const [search, setSearch] = useState('');
    const [filterType, setFilterType] = useState('');
    const [filterActive, setFilterActive] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [editCustomer, setEditCustomer] = useState(null);
    const [showPendingUpdate, setShowPendingUpdate] = useState(null);

    const filteredCustomers = customers.filter(customer => {
      const matchesSearch = !search ||
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone?.includes(search);
      const matchesType = !filterType || customer.connectionType === filterType;
      const matchesActive = filterActive === '' ||
        (filterActive === 'true' && customer.isActive) ||
        (filterActive === 'false' && !customer.isActive);
      return matchesSearch && matchesType && matchesActive;
    });

    const handleAddCustomer = async (customerData) => {
      try {
        const data = await apiRequest('/customers', 'POST', customerData);
        await loadCustomers();
        await loadDashboardStats();
        setShowAddForm(false);
        alert('✅ Customer added successfully!');
      } catch (error) {
        alert('❌ Error adding customer: ' + error.message);
      }
    };

    const handleUpdateCustomer = async (id, updateData) => {
      try {
        await apiRequest(`/customers/${id}`, 'PUT', updateData);
        await loadCustomers();
        await loadDashboardStats();
        setEditCustomer(null);
        alert('✅ Customer updated successfully!');
      } catch (error) {
        alert('❌ Error updating customer: ' + error.message);
      }
    };

    const handleDeleteCustomer = async (id) => {
      if (window.confirm('⚠️ Are you sure you want to delete this customer?')) {
        try {
          await apiRequest(`/customers/${id}`, 'DELETE');
          await loadCustomers();
          await loadDashboardStats();
          alert('✅ Customer deleted successfully!');
        } catch (error) {
          alert('❌ Error deleting customer: ' + error.message);
        }
      }
    };

    const handleUpdatePendingAmount = async (customerId, amount, operation) => {
      if (!amount || isNaN(parseFloat(amount))) {
        alert('❌ Please enter a valid amount');
        return;
      }

      try {
        const customer = customers.find(c => c._id === customerId);

        // Update customer's pending amount
        await apiRequest(`/customers/${customerId}/pending`, 'PUT', {
          amount: parseFloat(amount),
          operation
        });

        // Create payment record if customer is paying (subtract operation)
        if (operation === 'subtract') {
          await createPendingPayment(customer, amount, operation);
        }

        // Reload all data
        await loadCustomers();
        await loadPayments();
        await loadDashboardStats();

        setShowPendingUpdate(null);
        alert('✅ Pending amount updated successfully!');
      } catch (error) {
        alert('❌ Error updating pending amount: ' + error.message);
      }
    };

    // NEW: Function to create a pending payment record
    const createPendingPayment = async (customer, amount, operation) => {
      try {
        const paymentData = {
          customerName: customer.name,
          phone: customer.phone || '',
          address: customer.address || '',
          connectionType: customer.connectionType,
          paymentDate: new Date().toISOString().split('T')[0],
          paymentType: 'cash',
          amount: operation === 'subtract' ? parseFloat(amount) : 0,
          totalAmount: parseFloat(amount),
          amountPaying: operation === 'subtract' ? parseFloat(amount) : 0,
          pendingAmount: customer.pendingAmount - (operation === 'subtract' ? parseFloat(amount) : 0),
          notes: operation === 'subtract'
            ? `Pending amount settled: ₹${amount}`
            : `Pending amount added: ₹${amount}`
        };

        await apiRequest('/payments', 'POST', paymentData);
      } catch (error) {
        console.error('Error creating pending payment:', error);
      }
    };

    return (
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Customer Management</h2>
            <p className="text-gray-600">Manage all your cable and WiFi customers</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add New Customer
          </button>
        </div>

        {/* Filters */}
        <GlassCard className="p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search by name or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 pl-10 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Services</option>
              <option value="cable">📺 Cable TV</option>
              <option value="wifi">📶 Broadband</option>
              <option value="both">📺📶 Both Services</option>
            </select>

            <select
              value={filterActive}
              onChange={(e) => setFilterActive(e.target.value)}
              className="px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="true">✅ Active</option>
              <option value="false">❌ Inactive</option>
            </select>

            <button
              onClick={() => {
                setSearch('');
                setFilterType('');
                setFilterActive('');
              }}
              className="px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm transition-colors font-medium"
            >
              Clear Filters
            </button>
          </div>
        </GlassCard>

        {(showAddForm || editCustomer) && (
          <CustomerFormModal
            customer={editCustomer}
            onSave={editCustomer ?
              (data) => handleUpdateCustomer(editCustomer._id, data) :
              handleAddCustomer
            }
            onClose={() => {
              setShowAddForm(false);
              setEditCustomer(null);
            }}
          />
        )}

        {showPendingUpdate && (
          <PendingAmountModal
            customer={customers.find(c => c._id === showPendingUpdate)}
            onSave={(amount, operation) =>
              handleUpdatePendingAmount(showPendingUpdate, amount, operation)
            }
            onClose={() => setShowPendingUpdate(null)}
          />
        )}

        <GlassCard>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50/50 to-transparent backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Customer Details</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Service Type</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Monthly</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Pending</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer._id} className="border-b hover:bg-blue-50/30 backdrop-blur-sm transition-all duration-200 group">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-800">{customer.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{customer.address?.substring(0, 40)}...</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{customer.phone || 'N/A'}</div>
                      <div className="text-sm text-gray-500">Joined: {new Date(customer.createdAt || customer._id).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={customer.connectionType === 'wifi' ? 'green' : 'blue'}>
                        {customer.connectionType === 'wifi' ? '📶 WiFi' : '📺 Cable'}
                        {customer.connectionType === 'both' ? ' Both' : ''}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">
                        ₹{customer.monthlyCharge?.toLocaleString() || '0'}
                      </div>
                      <div className="text-sm text-gray-500">per month</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`font-bold text-lg ${customer.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                          ₹{customer.pendingAmount?.toLocaleString() || '0'}
                        </div>
                        <button
                          onClick={() => setShowPendingUpdate(customer._id)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Update
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={customer.isActive ? 'green' : 'red'}>
                        {customer.isActive ? '✅ Active' : '❌ Inactive'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => setEditCustomer(customer)}
                          className="text-blue-600 hover:text-blue-800 font-medium px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCustomer(customer._id)}
                          className="text-red-600 hover:text-red-800 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📭</span>
              </div>
              <p className="text-lg text-gray-700 mb-2">No customers found</p>
              <p className="text-gray-500">Try adjusting your search filters or add a new customer</p>
            </div>
          )}
        </GlassCard>
      </div>
    );
  };

  const CustomerFormModal = ({ customer, onSave, onClose }) => {
    const [formData, setFormData] = useState({
      name: customer?.name || '',
      phone: customer?.phone || '',
      address: customer?.address || '',
      connectionType: customer?.connectionType || 'cable',
      monthlyCharge: customer?.monthlyCharge || '',
      isActive: customer?.isActive !== false ? 'true' : 'false',
      notes: customer?.notes || ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const submitData = {
        ...formData,
        monthlyCharge: parseFloat(formData.monthlyCharge) || 0,
        isActive: formData.isActive === 'true'
      };
      onSave(submitData);
    };

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/20">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                {customer ? '✏️ Edit Customer' : '👤 Add New Customer'}
              </h3>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 text-2xl transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Address *</label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="2"
                  placeholder="Complete address for installation"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Service Type *</label>
                  <select
                    required
                    value={formData.connectionType}
                    onChange={(e) => setFormData({ ...formData, connectionType: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="cable">📺 Cable TV</option>
                    <option value="wifi">📶 Broadband</option>
                    <option value="both">📺📶 Both Services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Monthly Charge (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={formData.monthlyCharge}
                    onChange={(e) => setFormData({ ...formData, monthlyCharge: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Monthly subscription"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Account Status</label>
                  <select
                    value={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="true">✅ Active</option>
                    <option value="false">❌ Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Installation notes, special requests, etc."
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-medium transition-all shadow-lg hover:shadow-xl"
                >
                  {customer ? 'Update Customer' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const PendingAmountModal = ({ customer, onSave, onClose }) => {
    const [amount, setAmount] = useState('');
    const [operation, setOperation] = useState('subtract');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(amount, operation);
    };

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Update Account Balance</h3>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50/50 to-purple-50/50 p-4 rounded-xl">
                <p className="text-gray-700 font-medium mb-1">Customer</p>
                <p className="text-lg font-semibold text-gray-800">{customer?.name}</p>
                <p className="text-sm text-gray-600 mt-1">
                  Current Pending: <span className="font-bold text-red-600">
                    ₹{customer?.pendingAmount?.toLocaleString() || '0'}
                  </span>
                </p>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Amount (₹) *</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter amount"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Transaction Type *</label>
                <select
                  value={operation}
                  onChange={(e) => setOperation(e.target.value)}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="subtract">➖ Receive Payment (Subtract)</option>
                  <option value="add">➕ Add to Balance</option>
                  <option value="set">🎯 Set Exact Amount</option>
                </select>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-medium"
                >
                  Update Balance
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const Payments = () => {
    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const [filters, setFilters] = useState({
      startDate: '',
      endDate: '',
      connectionType: '',
      paymentType: '',
      month: '',
      year: ''
    });

    // Group payments by customer
    const groupedPayments = payments.reduce((acc, payment) => {
      const customerName = payment.customer?.name || payment.customerName;
      if (!acc[customerName]) {
        acc[customerName] = {
          customer: payment.customer,
          customerName: customerName,
          payments: [],
          totalPaid: 0,
          currentPending: customers.find(c => c.name === customerName)?.pendingAmount || 0
        };
      }
      acc[customerName].payments.push(payment);
      acc[customerName].totalPaid += payment.amount || 0;
      return acc;
    }, {});

    // Filter payments with latest first (already sorted in loadPayments)
    const filteredPayments = payments.filter(payment => {
      if (filters.startDate && new Date(payment.paymentDate) < new Date(filters.startDate)) return false;
      if (filters.endDate && new Date(payment.paymentDate) > new Date(filters.endDate)) return false;
      if (filters.connectionType && payment.connectionType !== filters.connectionType) return false;
      if (filters.paymentType && payment.paymentType !== filters.paymentType) return false;
      if (filters.month && payment.month !== filters.month) return false;
      if (filters.year && payment.year !== parseInt(filters.year)) return false;
      return true;
    });

    const handleRecordPayment = async (paymentData) => {
      try {
        await apiRequest('/payments', 'POST', paymentData);
        await loadPayments();
        await loadCustomers();
        await loadDashboardStats();
        setShowPaymentForm(false);
        alert('✅ Payment recorded successfully!');
      } catch (error) {
        alert('❌ Error recording payment: ' + error.message);
      }
    };

    const handleDeletePayment = async (id) => {
      if (window.confirm('⚠️ Are you sure you want to delete this payment?')) {
        try {
          await apiRequest(`/payments/${id}`, 'DELETE');
          await loadPayments();
          await loadCustomers();
          await loadDashboardStats();
          alert('✅ Payment deleted successfully!');
        } catch (error) {
          alert('❌ Error deleting payment: ' + error.message);
        }
      }
    };

    return (
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Payment Management</h2>
            <p className="text-gray-600">Record and track all customer payments</p>
          </div>
          <button
            onClick={() => setShowPaymentForm(true)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center gap-2"
          >
            <span className="text-xl">💰</span>
            Record New Payment
          </button>
        </div>

        {/* Filters */}
        <GlassCard className="p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Transactions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Start Date</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">End Date</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Service Type</label>
              <select
                value={filters.connectionType}
                onChange={(e) => setFilters({ ...filters, connectionType: e.target.value })}
                className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Services</option>
                <option value="cable">📺 Cable</option>
                <option value="wifi">📶 WiFi</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setFilters({
                startDate: '',
                endDate: '',
                connectionType: '',
                paymentType: '',
                month: '',
                year: ''
              })}
              className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm font-medium"
            >
              Clear All Filters
            </button>
          </div>
        </GlassCard>

        {showPaymentForm && (
          <PaymentFormModal
            customers={customers}
            onSubmit={handleRecordPayment}
            onClose={() => setShowPaymentForm(false)}
          />
        )}

        {/* Customer Payment Summary */}
        <GlassCard className="mb-6 p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📋 Customer Payment Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(groupedPayments).map((customerData, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50/50 to-green-50/50 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-gray-800">{customerData.customerName}</h4>
                    <p className="text-sm text-gray-600">
                      {customerData.customer?.phone || 'No phone'}
                    </p>
                  </div>
                  <Badge color={customerData.customer?.connectionType === 'wifi' ? 'green' : 'blue'}>
                    {customerData.customer?.connectionType?.toUpperCase() || 'N/A'}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Paid:</span>
                    <span className="font-bold text-green-600">₹{customerData.totalPaid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Current Pending:</span>
                    <span className={`font-bold ${customerData.currentPending > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ₹{customerData.currentPending.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Transactions:</span>
                    <span className="font-bold text-blue-600">{customerData.payments.length}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* All Payment Transactions */}
        <GlassCard>
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">📝 All Transactions</h3>
                <p className="text-gray-600 text-sm mt-1">Showing latest transactions first</p>
              </div>
              <Badge color="blue">
                {filteredPayments.length} records
              </Badge>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50/50 to-transparent backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Date & Time</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Customer</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Service</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Amount</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Payment Method</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Remaining Amount</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment._id} className="border-b hover:bg-blue-50/30 backdrop-blur-sm transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-medium">
                        {new Date(payment.paymentDate).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {payment.month || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">
                        {payment.customer?.name || payment.customerName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {payment.notes}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={payment.connectionType === 'wifi' ? 'green' : 'blue'}>
                        {payment.connectionType.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-green-600 font-bold text-lg">
                        ₹{payment.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={
                        payment.paymentType === 'cash' ? 'green' :
                          payment.paymentType === 'upi' ? 'blue' :
                            payment.paymentType === 'bank_transfer' ? 'purple' : 'yellow'
                      }>
                        {payment.paymentType.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${payment.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        ₹{payment.pendingAmount?.toLocaleString() || '0'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeletePayment(payment._id)}
                        className="text-red-600 hover:text-red-800 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💸</span>
              </div>
              <p className="text-lg text-gray-700 mb-2">No payments found</p>
              <p className="text-gray-500">Try changing your filters or record a new payment</p>
            </div>
          )}
        </GlassCard>
      </div>
    );
  };

  const PaymentFormModal = ({ customers, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
      customerName: '',
      phone: '',
      address: '',
      connectionType: 'cable',
      paymentDate: new Date().toISOString().split('T')[0],
      paymentType: 'cash',
      totalAmount: '',
      amountPaying: '',
      transactionId: '',
      notes: ''
    });

    const [customerSuggestions, setCustomerSuggestions] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const handleCustomerNameChange = (value) => {
      setFormData({ ...formData, customerName: value });
      setSelectedCustomer(null);

      if (value.length > 1) {
        const suggestions = customers.filter(customer =>
          customer.name.toLowerCase().includes(value.toLowerCase())
        );
        setCustomerSuggestions(suggestions);
      } else {
        setCustomerSuggestions([]);
      }
    };

    const selectCustomer = (customer) => {
      setSelectedCustomer(customer);
      setFormData({
        ...formData,
        customerName: customer.name,
        phone: customer.phone || '',
        address: customer.address || '',
        connectionType: customer.connectionType
      });
      setCustomerSuggestions([]);
    };

    const calculateNewPending = () => {
      const prevPending = selectedCustomer?.pendingAmount || 0;
      const total = parseFloat(formData.totalAmount) || 0;
      const paying = parseFloat(formData.amountPaying) || 0;
      return Math.max(0, prevPending + total - paying);
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      if (!formData.customerName) {
        alert('❌ Please enter customer name');
        return;
      }

      if (!formData.totalAmount) {
        alert('❌ Please enter total bill amount');
        return;
      }

      const totalAmount = parseFloat(formData.totalAmount);
      const amountPaying = parseFloat(formData.amountPaying);

      if (amountPaying > totalAmount + (selectedCustomer?.pendingAmount || 0)) {
        alert('❌ Amount paying cannot be more than total bill + pending amount');
        return;
      }

      const paymentData = {
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        connectionType: formData.connectionType,
        paymentDate: formData.paymentDate,
        paymentType: formData.paymentType,
        amount: amountPaying,
        totalAmount: totalAmount,
        amountPaying: amountPaying,
        pendingAmount: selectedCustomer?.pendingAmount || 0,
        transactionId: formData.transactionId,
        notes: formData.notes
      };

      onSubmit(paymentData);
    };

    const newPending = calculateNewPending();

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-white/20">

          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xl p-6 border-b flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">💰 Record Payment</h3>
              <p className="text-gray-600 text-sm mt-1">Enter payment details for customer</p>
            </div>
            <button onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-700 transition-colors">✕</button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto px-6 py-4">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => handleCustomerNameChange(e.target.value)}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Start typing customer name..."
                />

                {customerSuggestions.length > 0 && (
                  <div className="mt-2 border border-gray-300 rounded-xl bg-white/95 backdrop-blur-xl shadow-lg max-h-60 overflow-y-auto">
                    {customerSuggestions.map(customer => (
                      <div
                        key={customer._id}
                        onClick={() => selectCustomer(customer)}
                        className="px-4 py-3 hover:bg-blue-50/50 backdrop-blur-sm cursor-pointer border-b last:border-b-0 transition-colors"
                      >
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-gray-600">
                          📞 {customer.phone || 'No phone'} •
                          {customer.connectionType === 'wifi' ? ' 📶' : ' 📺'} {customer.connectionType} •
                          Balance: <span className={`font-bold ${customer.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            ₹{customer.pendingAmount?.toLocaleString() || '0'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="10-digit number"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Service Type *</label>
                  <select
                    required
                    value={formData.connectionType}
                    onChange={(e) => setFormData({ ...formData, connectionType: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="cable">📺 Cable TV</option>
                    <option value="wifi">📶 Broadband</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Payment Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.paymentDate}
                    onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="2"
                  placeholder="Customer address"
                />
              </div>

              <div className="bg-gradient-to-r from-blue-50/80 to-purple-50/80 backdrop-blur-sm p-6 rounded-2xl border border-blue-200">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">💳 Payment Details</h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Total Bill (₹) *</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={formData.totalAmount}
                      onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                      className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Total bill amount"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Paying Now (₹) *</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={formData.amountPaying}
                      onChange={(e) => setFormData({ ...formData, amountPaying: e.target.value })}
                      className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Amount paying now"
                    />
                    <p className="text-sm text-gray-500 mt-1">Customer can pay any amount (dynamic)</p>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Previous Balance (₹)</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={selectedCustomer?.pendingAmount || 0}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-100/80 backdrop-blur-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Payment Method *</label>
                  <select
                    required
                    value={formData.paymentType}
                    onChange={(e) => setFormData({ ...formData, paymentType: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="cash">💵 Cash</option>
                    <option value="upi">📱 UPI</option>
                    <option value="bank_transfer">🏦 Bank Transfer</option>
                    <option value="cheque">📄 Cheque</option>
                  </select>
                </div>
              </div>

              {formData.totalAmount && formData.amountPaying && (
                <div className="bg-gradient-to-r from-blue-100/80 to-green-100/80 backdrop-blur-sm p-6 rounded-2xl border border-blue-300">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">📊 Payment Calculation</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Previous Balance:</span>
                        <span className="font-bold text-red-600">
                          ₹{(selectedCustomer?.pendingAmount || 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">+ Current Bill:</span>
                        <span className="font-bold">
                          ₹{parseFloat(formData.totalAmount).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">- Paying Now:</span>
                        <span className="font-bold text-green-600">
                          ₹{parseFloat(formData.amountPaying).toLocaleString()}
                        </span>
                      </div>
                      <div className="h-px bg-gray-300 my-2"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-800">Pending:</span>
                        <span className={`text-2xl font-bold ${newPending > 0 ? 'text-red-600' : 'text-green-600'}`}>
                          ₹{newPending.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-300 flex flex-col items-center justify-center">
                      <div className={`text-3xl mb-2 ${newPending === 0 ? 'text-green-600' : 'text-yellow-600'}`}>
                        {newPending === 0 ? '🎉' : '📝'}
                      </div>
                      <div className={`text-lg font-bold text-center ${newPending === 0 ? 'text-green-600' : 'text-yellow-600'}`}>
                        {newPending === 0 ? 'FULLY PAID' : 'PARTIAL PAYMENT'}
                      </div>
                      <p className="text-sm text-gray-600 text-center mt-2">
                        {newPending === 0 ?
                          'All balances cleared!' :
                          `₹${newPending.toLocaleString()} balance remains`
                        }
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Transaction ID (Optional)</label>
                  <input
                    type="text"
                    value={formData.transactionId}
                    onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="For UPI/Bank transactions"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Notes (Optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="2"
                    placeholder="Payment reference or notes..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-medium shadow-lg hover:shadow-xl"
                >
                  💰 Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const Profile = () => {
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [passwordData, setPasswordData] = useState({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });

    const handlePasswordUpdate = async (e) => {
      e.preventDefault();

      if (passwordData.newPassword !== passwordData.confirmPassword) {
        alert('❌ New passwords do not match');
        return;
      }

      if (passwordData.newPassword.length < 6) {
        alert('❌ New password must be at least 6 characters long');
        return;
      }

      try {
        await apiRequest('/auth/updatepassword', 'PUT', {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        });

        alert('✅ Password updated successfully!');
        setShowPasswordForm(false);
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } catch (error) {
        alert('❌ Error updating password: ' + error.message);
      }
    };

    const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsLoggedIn(false);
      setUser(null);
      setCustomers([]);
      setPayments([]);
      setDashboardStats(null);
      setCurrentView('dashboard');
    };

    return (
      <div className="p-4 md:p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Profile Settings</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GlassCard className="p-6">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">👤 Account Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-r from-blue-50/50 to-transparent backdrop-blur-sm p-4 rounded-xl">
                    <label className="block text-gray-600 text-sm mb-2">Full Name</label>
                    <p className="font-medium text-lg text-gray-800">{user?.name}</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50/50 to-transparent backdrop-blur-sm p-4 rounded-xl">
                    <label className="block text-gray-600 text-sm mb-2">Phone Number</label>
                    <p className="font-medium text-lg text-gray-800">{user?.phone}</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-50/50 to-transparent backdrop-blur-sm p-4 rounded-xl">
                    <label className="block text-gray-600 text-sm mb-2">Account Role</label>
                    <Badge color="blue" className="mt-1">
                      {user?.role?.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50/50 to-transparent backdrop-blur-sm p-4 rounded-xl">
                    <label className="block text-gray-600 text-sm mb-2">Last Login</label>
                    <p className="font-medium text-lg text-gray-800">
                      {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">🔒 Security Settings</h3>
                    <p className="text-gray-600 mt-1">Manage your account security and password</p>
                  </div>
                  <button
                    onClick={() => setShowPasswordForm(true)}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-medium shadow-lg hover:shadow-xl"
                  >
                    Change Password
                  </button>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:from-red-700 hover:to-pink-700 font-medium shadow-lg hover:shadow-xl"
                >
                  Logout from System
                </button>
              </div>
            </GlassCard>
          </div>

          <div>
            <GlassCard className="p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white font-bold">U</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{user?.name}</h3>
                <p className="text-gray-600">{user?.role}</p>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-gradient-to-r from-blue-50/50 to-transparent rounded-lg">
                  <p className="text-sm text-gray-600">Account Created</p>
                  <p className="font-medium">January 15, 2024</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-green-50/50 to-transparent rounded-lg">
                  <p className="text-sm text-gray-600">Total Actions</p>
                  <p className="font-medium">1,248</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-purple-50/50 to-transparent rounded-lg">
                  <p className="text-sm text-gray-600">Active Sessions</p>
                  <p className="font-medium">1</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {showPasswordForm && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 w-full max-w-md border border-white/20">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Change Password</h3>
                <button
                  onClick={() => {
                    setShowPasswordForm(false);
                    setPasswordData({
                      currentPassword: '',
                      newPassword: '',
                      confirmPassword: ''
                    });
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Password *</label>
                  <input
                    type="password"
                    required
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">New Password *</label>
                  <input
                    type="password"
                    required
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Confirm New Password *</label>
                  <input
                    type="password"
                    required
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowPasswordForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50/50 backdrop-blur-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-medium"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  const Navigation = () => {
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'customers', label: 'Customers', icon: '👥' },
      { id: 'payments', label: 'Payments', icon: '💰' },
      { id: 'profile', label: 'Profile', icon: '👤' }
    ];

    return (
      <nav className="bg-gradient-to-r from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-xl text-white border-b border-white/10 shadow-lg">
        <div className="container mx-auto">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden text-white text-2xl hover:text-gray-300 transition-colors"
              >
                ☰
              </button>
              <div className="flex items-center gap-3">
                <div>
                  <PratimaCableLogo />
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-1 bg-gray-800/50 backdrop-blur-sm p-1 rounded-2xl">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${currentView === item.id
                      ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/80 backdrop-blur-sm shadow-lg'
                      : 'hover:bg-white/10'
                    }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-gray-300">{user?.role}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{user?.name?.charAt(0) || 'U'}</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  };

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50">
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <Navigation />

      <main className="container mx-auto">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'customers' && <CustomersList />}
        {currentView === 'payments' && <Payments />}
        {currentView === 'profile' && <Profile />}
      </main>

      <footer className="bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-xl text-white p-6 mt-8 border-t border-white/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded"></div>
                <h3 className="font-bold">Pratima Cable & WiFi</h3>
              </div>
              <p className="text-gray-400 text-sm">Premium connectivity management system</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm">© {new Date().getFullYear()} Pratima Cable. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;