







// import React, { useEffect, useState, useRef } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { 
//   FaUserCircle, 
//   FaSignOutAlt, 
//   FaTasks, 
//   FaBell, 
//   FaUsers, 
//   FaChartLine,
//   FaCalendarAlt,
//   FaClock,
//   FaCheckCircle,
//   FaExclamationTriangle,
//   FaSun,
//   FaMoon,
//   FaCog,
//   FaPlus,
//   FaEye,
//   FaArrowUp,
//   FaFilter,
//   FaSearch,
//   FaHome,
//   FaChevronRight,
//   FaBars,
//   FaTimes,
//   FaChartBar,
//   FaUserCog,
//   FaInbox,
//   FaClipboardList
// } from 'react-icons/fa';
// import './Homepage.css'

// const HomePage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const savedTheme = localStorage.getItem("darkMode");
//     return savedTheme ? JSON.parse(savedTheme) : false;
//   });
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [stats, setStats] = useState({
//     totalTasks: 0,
//     completedTasks: 0,
//     pendingAlerts: 0,
//     activeUsers: 0,
//     overdueTasks: 0,
//     todayTasks: 0,
//     inProgressTasks: 0
//   });
//   const [user, setUser] = useState(null);
//   const [recentTasks, setRecentTasks] = useState([]);
//   const profileMenuRef = useRef(null);

//   // Navigation items based on user role
//   const getNavigationItems = () => {
//     const baseItems = [
//       { path: '/', icon: FaHome, label: 'Dashboard', active: true },
//     ];

//     if (user?.role === "Admin") {
//       return [
//         ...baseItems,
//         { path: '/assign-tasks', icon: FaPlus, label: 'Assign Tasks' },
//         { path: '/view-tasks', icon: FaClipboardList, label: 'All Tasks' },
//         { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
//         { path: '/receive-alerts', icon: FaInbox, label: 'Receive Alerts' },
//         { path: '/registered-users', icon: FaUsers, label: 'Manage Users' },
//         { path: '/analytics', icon: FaChartBar, label: 'Analytics' },
//       ];
//     } else {
//       return [
//         ...baseItems,
//         { path: '/view-tasks', icon: FaTasks, label: 'My Tasks' },
//         { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
//         { path: '/calendar', icon: FaCalendarAlt, label: 'Calendar' },
//       ];
//     }
//   };

//   // Check authentication and load user data
//   useEffect(() => {
//     try {
//       const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//       if (!loggedInUser) {
//         navigate("/login");
//         return;
//       }
//       setUser(loggedInUser);

//       // Load tasks and calculate stats
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//       const myTasks = loggedInUser.role === "Admin"
//         ? allTasks
//         : allTasks.filter((task) => task.assignedTo === loggedInUser.email);

//       const totalTasks = myTasks.length;
//       const completedTasks = myTasks.filter((task) => task.status === "Completed").length;
//       const inProgressTasks = myTasks.filter((task) => task.status === "In Progress").length;
//       const pendingAlerts = myTasks.filter((task) => task.status === "Pending").length;
//       const overdueTasks = myTasks.filter((task) => {
//         if (task.dueDate) {
//           const dueDate = new Date(task.dueDate);
//           return dueDate < new Date() && task.status !== "Completed";
//         }
//         return false;
//       }).length;

//       const today = new Date().toISOString().split('T')[0];
//       const todayTasks = myTasks.filter((task) => {
//         if (task.dueDate) {
//           const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
//           return taskDate === today;
//         }
//         return false;
//       }).length;
      
      
//       // Get active users count (for admin)
//       const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//       const activeUsers = allUsers.length;

//       // Get recent tasks (last 5)
//       const sortedTasks = myTasks
//         .sort((a, b) => new Date(b.createdAt || b.assignedDate || 0) - new Date(a.createdAt || a.assignedDate || 0))
//         .slice(0, 4);

//       setStats({ totalTasks, completedTasks, pendingAlerts, activeUsers, overdueTasks, todayTasks, inProgressTasks });
//       setRecentTasks(sortedTasks);
//     } catch (error) {
//       console.error("Error loading user data:", error);
//       localStorage.removeItem("loggedInUser");
//       navigate("/login");
//     }
//   }, [navigate]);

//   // Update time every minute
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     return () => clearInterval(timer);
//   }, []);

//   // Save theme to localStorage when it changes
//   useEffect(() => {
//     localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    
//     if (isDarkMode) {
//       document.body.classList.add('dark-theme');
//     } else {
//       document.body.classList.remove('dark-theme');
//     }
//   }, [isDarkMode]);

//   // Close profile menu on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
//         setShowProfileMenu(false);
//       }
//     };
    
//     if (showProfileMenu) {
//       document.addEventListener("mousedown", handler);
//       return () => document.removeEventListener("mousedown", handler);
//     }
//   }, [showProfileMenu]);

//   const handleLogout = () => {
//     try {
//       localStorage.removeItem("loggedInUser");
//       document.body.classList.remove('dark-theme');
//       setUser(null);
//       navigate("/login");
//     } catch (error) {
//       console.error("Error during logout:", error);
//       navigate("/login");
//     }
//   };

//   const toggleTheme = () => {
//     setIsDarkMode(prev => !prev);
//     setShowProfileMenu(false);
//   };

//   const formatTime = (date) => {
//     try {
//       return date.toLocaleTimeString([], { 
//         hour: '2-digit', 
//         minute: '2-digit',
//         hour12: true 
//       });
//     } catch (error) {
//       return new Date().toLocaleTimeString();
//     }
//   };

//   const formatDate = (date) => {
//     try {
//       return date.toLocaleDateString([], { 
//         weekday: 'long', 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric' 
//       });
//     } catch (error) {
//       return new Date().toLocaleDateString();
//     }
//   };

//   const getGreeting = () => {
//     const hour = currentTime.getHours();
//     if (hour < 12) return "Good Morning";
//     if (hour < 17) return "Good Afternoon";
//     return "Good Evening";
//   };

//   const getTaskPriorityColor = (priority) => {
//     switch(priority?.toLowerCase()) {
//       case 'high': return '#EF4444';
//       case 'medium': return '#F59E0B';
//       case 'low': return '#10B981';
//       default: return '#6B7280';
//     }
//   };

//   const getTaskStatusColor = (status) => {
//     switch(status?.toLowerCase()) {
//       case 'completed': return '#10B981';
//       case 'in progress': return '#3B82F6';
//       case 'pending': return '#F59E0B';
//       default: return '#6B7280';
//     }
//   };

//   if (!user) {
//     return (
//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: '100vh',
//         background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
//         color: 'white',
//         fontSize: '16px',
//         fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
//       }}>
//         <div style={{
//           textAlign: 'center',
//           padding: '2rem',
//           borderRadius: '16px',
//           background: 'rgba(255,255,255,0.05)',
//           backdropFilter: 'blur(10px)',
//           border: '1px solid rgba(255,255,255,0.1)'
//         }}>
//           <div className="spinner" style={{
//             width: '32px',
//             height: '32px',
//             border: '3px solid rgba(255,255,255,0.1)',
//             borderTop: '3px solid #3B82F6',
//             borderRadius: '50%',
//             animation: 'spin 1s linear infinite',
//             margin: '0 auto 1rem'
//           }}></div>
//           Loading Dashboard...
//         </div>
//         <style>{`
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }
//         `}</style>
//       </div>
//     );
//   }

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: isDarkMode ? '#0F172A' : '#F8FAFC',
//       fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
//       display: 'flex'
//     }}>
//       <style>{`
//         * {
//           box-sizing: border-box;
//         }
        
//         /* Custom scrollbar styles for sidebar */
//         .sidebar-content::-webkit-scrollbar {
//           width: 6px;
//         }
        
//         .sidebar-content::-webkit-scrollbar-track {
//           background: ${isDarkMode ? 'rgba(51, 65, 85, 0.1)' : 'rgba(226, 232, 240, 0.3)'};
//           border-radius: 3px;
//         }
        
//         .sidebar-content::-webkit-scrollbar-thumb {
//           background: ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.5)'};
//           border-radius: 3px;
//         }
        
//         .sidebar-content::-webkit-scrollbar-thumb:hover {
//           background: ${isDarkMode ? 'rgba(148, 163, 184, 0.5)' : 'rgba(148, 163, 184, 0.7)'};
//         }
        
//         .sidebar-item {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           padding: 12px 16px;
//           margin: 4px 12px;
//           border-radius: 8px;
//           color: ${isDarkMode ? '#94A3B8' : '#64748B'};
//           text-decoration: none;
//           font-weight: 500;
//           font-size: 14px;
//           transition: all 0.2s ease;
//           position: relative;
//           overflow: hidden;
//         }
        
//         .sidebar-item:hover {
//           background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
//           color: ${isDarkMode ? '#E2E8F0' : '#1E293B'};
//           transform: translateX(4px);
//         }
        
//         .sidebar-item.active {
//           background: linear-gradient(135deg, #3B82F6, #1D4ED8);
//           color: white;
//           box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
//         }
        
//         .sidebar-item.active::before {
//           content: '';
//           position: absolute;
//           left: 0;
//           top: 0;
//           bottom: 0;
//           width: 3px;
//           background: white;
//         }
        
//         .stat-card {
//           background: ${isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)'};
//           backdrop-filter: blur(20px);
//           border-radius: 16px;
//           border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
//           box-shadow: ${isDarkMode 
//             ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)' 
//             : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'};
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }
        
//         .stat-card:hover {
//           transform: translateY(-4px);
//           box-shadow: ${isDarkMode 
//             ? '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.2)' 
//             : '0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'};
//         }
        
//         .glass-card {
//           background: ${isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)'};
//           backdrop-filter: blur(20px);
//           border-radius: 16px;
//           border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
//           box-shadow: ${isDarkMode 
//             ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)' 
//             : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'};
//           transition: all 0.3s ease;
//         }
        
//         .task-item {
//           padding: 16px;
//           border-radius: 12px;
//           background: ${isDarkMode ? 'rgba(15, 23, 42, 0.4)' : 'rgba(248, 250, 252, 0.6)'};
//           border: 1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'};
//           margin-bottom: 12px;
//           transition: all 0.2s ease;
//         }
        
//         .task-item:hover {
//           transform: translateX(4px);
//           border-color: ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)'};
//           background: ${isDarkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(59, 130, 246, 0.02)'};
//         }
        
//         .progress-ring {
//           transform: rotate(-90deg);
//         }
        
//         .progress-ring-circle {
//           transition: stroke-dasharray 0.35s;
//           transform: rotate(-90deg);
//           transform-origin: 50% 50%;
//         }
        
//         .sidebar-toggle {
//           position: fixed;
//           top: 20px;
//           left: ${sidebarCollapsed ? '20px' : '280px'};
//           z-index: 1001;
//           background: ${isDarkMode ? '#1E293B' : '#FFFFFF'};
//           border: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
//           border-radius: 8px;
//           padding: 8px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
//         }
        
//         .sidebar-toggle:hover {
//           background: ${isDarkMode ? '#334155' : '#F8FAFC'};
//         }
        
//         .profile-dropdown {
//           position: absolute;
//           top: 100%;
//           right: 0;
//           background: ${isDarkMode ? '#1E293B' : '#FFFFFF'};
//           border-radius: 12px;
//           box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//           border: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
//           min-width: 220px;
//           z-index: 1000;
//           margin-top: 8px;
//           overflow: hidden;
//         }
        
//         .dropdown-item {
//           padding: 14px 18px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           cursor: pointer;
//           color: ${isDarkMode ? '#F1F5F9' : '#334155'};
//           border-bottom: 1px solid ${isDarkMode ? '#334155' : '#F1F5F9'};
//           transition: all 0.2s ease;
//           font-size: 14px;
//           font-weight: 500;
//         }
        
//         .dropdown-item:hover {
//           background: ${isDarkMode ? '#334155' : '#F8FAFC'};
//         }
        
//         .dropdown-item:last-child {
//           border-bottom: none;
//         }
        
//         .logout-item {
//           color: #EF4444 !important;
//         }
        
//         .logout-item:hover {
//           background: rgba(239, 68, 68, 0.1) !important;
//         }
        
//         @media (max-width: 1024px) {
//           .sidebar-toggle {
//             left: 20px !important;
//           }
//         }
        
//         @media (max-width: 768px) {
//           .stats-grid {
//             grid-template-columns: 1fr 1fr !important;
//           }
//         }
        
//         @media (max-width: 640px) {
//           .stats-grid {
//             grid-template-columns: 1fr !important;
//           }
//         }
//       `}</style>

//       {/* Sidebar Toggle Button */}
//       <button 
//         className="sidebar-toggle"
//         onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
//         style={{
//           color: isDarkMode ? '#94A3B8' : '#64748B'
//         }}
//       >
//         {sidebarCollapsed ? <FaBars size={16} /> : <FaTimes size={16} />}
//       </button>

//       {/* Sidebar */}
//       <nav style={{
//         width: sidebarCollapsed ? '0px' : '280px',
//         background: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
//         backdropFilter: 'blur(20px)',
//         borderRight: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//         height: '100vh',
//         position: 'fixed',
//         left: 0,
//         top: 0,
//         zIndex: 1000,
//         transition: 'all 0.3s ease',
//         overflow: 'hidden',
//         display: 'flex',
//         flexDirection: 'column'
//       }}>
//         {/* Logo Section */}
//         <div style={{
//           padding: '24px 20px',
//           borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//           flexShrink: 0
//         }}>
//           <div style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: '12px'
//           }}>
//             <div style={{
//               width: '36px',
//               height: '36px',
//               background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//               borderRadius: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               color: 'white',
//               fontSize: '18px',
//               fontWeight: '700'
//             }}>
//               T
//             </div>
//             <div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '18px',
//                 fontWeight: '700',
//                 lineHeight: 1
//               }}>
//                 TaskFlow Pro
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#64748B' : '#94A3B8',
//                 fontSize: '12px',
//                 fontWeight: '500'
//               }}>
//                 Enterprise Edition
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Scrollable Content Area */}
//         <div 
//           className="sidebar-content"
//           style={{
//             flex: 1,
//             overflowY: 'auto',
//             overflowX: 'hidden',
//             paddingTop: '16px',
//             paddingBottom: '16px',
//             scrollBehavior: 'smooth'
//           }}
//         >
//           <div style={{
//             color: isDarkMode ? '#64748B' : '#94A3B8',
//             fontSize: '11px',
//             fontWeight: '600',
//             textTransform: 'uppercase',
//             letterSpacing: '0.05em',
//             padding: '0 24px 8px 24px'
//           }}>
//             Main Menu
//           </div>
//           {getNavigationItems().map((item, index) => (
//             <Link
//               key={index}
//               to={item.path}
//               className={`sidebar-item ${item.active ? 'active' : ''}`}
//             >
//               <item.icon size={18} />
//               <span>{item.label}</span>
//             </Link>
//           ))}
          
//           <div style={{
//             color: isDarkMode ? '#64748B' : '#94A3B8',
//             fontSize: '11px',
//             fontWeight: '600',
//             textTransform: 'uppercase',
//             letterSpacing: '0.05em',
//             padding: '24px 24px 8px 24px'
//           }}>
//             Quick Stats
//           </div>
          
//           {/* Mini Stats in Sidebar */}
//           <div style={{ padding: '0 16px' }}>
//             <div style={{
//               background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//               border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//               borderRadius: '12px',
//               padding: '16px',
//               marginBottom: '12px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '8px'
//               }}>
//                 <span style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px',
//                   fontWeight: '500'
//                 }}>
//                   Tasks Completed
//                 </span>
//                 <FaCheckCircle 
//                   size={14} 
//                   color={isDarkMode ? '#3B82F6' : '#1D4ED8'} 
//                 />
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '700'
//               }}>
//                 {stats.completedTasks}
//               </div>
//             </div>
            
//             <div style={{
//               background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//               border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//               borderRadius: '12px',
//               padding: '16px',
//               marginBottom: '24px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '8px'
//               }}>
//                 <span style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px',
//                   fontWeight: '500'
//                 }}>
//                   Due Today
//                 </span>
//                 <FaClock 
//                   size={14} 
//                   color={isDarkMode ? '#10B981' : '#059669'} 
//                 />
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '700'
//               }}>
//                 {stats.todayTasks}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* User Profile Section - Fixed at bottom */}
//         <div style={{
//           padding: '16px',
//           borderTop: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//           flexShrink: 0
//         }}>
//           <div 
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '12px',
//               padding: '12px',
//               borderRadius: '12px',
//               background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(248, 250, 252, 0.8)',
//               cursor: 'pointer',
//               transition: 'all 0.2s ease',
//               position: 'relative'
//             }}
//             onClick={() => setShowProfileMenu(!showProfileMenu)}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.background = isDarkMode ? 'rgba(51, 65, 85, 0.5)' : 'rgba(241, 245, 249, 0.8)';
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.background = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(248, 250, 252, 0.8)';
//             }}
//           >
//             <div style={{
//               width: '40px',
//               height: '40px',
//               borderRadius: '50%',
//               background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               color: 'white',
//               fontSize: '16px',
//               fontWeight: '600'
//             }}>
//               {(user?.name || user?.username || 'U')[0].toUpperCase()}
//             </div>
//             <div style={{ flex: 1, minWidth: 0 }}>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '14px',
//                 fontWeight: '600',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//                 whiteSpace: 'nowrap'
//               }}>
//                 {user?.name || user?.username || 'User'}
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '12px',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//                 whiteSpace: 'nowrap'
//               }}>
//                 {user?.role || 'User'}
//               </div>
//             </div>
//             <FaChevronRight 
//               size={12} 
//               color={isDarkMode ? '#64748B' : '#94A3B8'}
//               style={{
//                 transform: showProfileMenu ? 'rotate(90deg)' : 'rotate(0deg)',
//                 transition: 'transform 0.2s ease'
//               }}
//             />
          
            
//             {showProfileMenu && (
//               <div className="profile-dropdown" ref={profileMenuRef}>
//                 <div className="dropdown-item">
//                   <FaUserCircle /> Profile Settings
//                 </div>
//                 <div className="dropdown-item" onClick={toggleTheme}>
//                   {isDarkMode ? <FaSun /> : <FaMoon />}
//                   {isDarkMode ? 'Light Mode' : 'Dark Mode'}
//                 </div>
//                 <div className="dropdown-item">
//                   <FaCog /> Preferences
//                 </div>
//                 <div className="dropdown-item logout-item" onClick={handleLogout}>
//                   <FaSignOutAlt /> Sign Out
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main style={{
//         flex: 1,
//         marginLeft: sidebarCollapsed ? '0px' : '280px',
//         transition: 'margin-left 0.3s ease',
//         background: isDarkMode 
//           ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
//           : 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
//         minHeight: '100vh'
//       }}>
//         {/* Top Header */}
//         <header style={{
//           background: isDarkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
//           backdropFilter: 'blur(20px)',
//           borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//           padding: '20px 32px',
//           position: 'sticky',
//           top: 0,
//           zIndex: 100
//         }}>
//           <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px'
//               }}>
//                 <button style={{
//                   background: 'none',
//                   border: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//                   borderRadius: '8px',
//                   padding: '8px',
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.target.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
//                   e.target.style.color = isDarkMode ? '#3B82F6' : '#1D4ED8';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.target.style.background = 'none';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)';
//                   e.target.style.color = isDarkMode ? '#94A3B8' : '#64748B';
//                 }}>
                  
//                 </button>
                
//                 <button style={{
//                   background: 'none',
//                   border: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//                   borderRadius: '8px',
//                   padding: '8px',
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease',
//                   position: 'relative'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.target.style.background = isDarkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
//                   e.target.style.color = isDarkMode ? '#F59E0B' : '#D97706';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.target.style.background = 'none';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)';
//                   e.target.style.color = isDarkMode ? '#94A3B8' : '#64748B';
//                 }}>
                 
//                   {stats.pendingAlerts > 0 && (
//                     <span style={{
//                       position: 'absolute',
//                       top: '-4px',
//                       right: '-4px',
//                       background: '#EF4444',
//                       color: 'white',
//                       borderRadius: '50%',
//                       width: '18px',
//                       height: '18px',
//                       fontSize: '10px',
//                       fontWeight: '600',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center'
//                     }}>
//                       {stats.pendingAlerts}
//                     </span>
//                   )}
//                 </button>
                
//                 {/* Logout Button */}
//                 <button 
//                   onClick={handleLogout}
//                   style={{
//                     background: 'linear-gradient(135deg, #EF4444, #DC2626)',
//                     border: 'none',
//                     borderRadius: '8px',
//                     padding: '8px 16px',
//                     color: 'white',
//                     cursor: 'pointer',
//                     transition: 'all 0.2s ease',
//                     fontSize: '14px',
//                     fontWeight: '500',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                      marginLeft: 'auto' 
//                   }}
//                   onMouseEnter={(e) => {
//                     e.target.style.transform = 'translateY(-2px)';
//                     e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.boxShadow = 'none';
//                   }}
//                 >
//                   <FaSignOutAlt size={14} />
//                   Logout
//                 </button>
//               </div>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>
//             <div>
//               <h1 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '28px',
//                 fontWeight: '700',
//                 margin: '0 0 4px 0'
//               }}>
//                 {getGreeting()}, {user?.name || user?.username || 'User'}! 👋
//               </h1>
//               <p style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '16px',
//                 margin: 0
//               }}>
//                 Ready to be productive today? Let's get things done.
//               </p>
//             </div>
            
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '20px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaClock size={16} />
//                 <span>{formatTime(currentTime)}</span>
//                 <span style={{ opacity: 0.5 }}>•</span>
//                 <span>{formatDate(currentTime).split(',')[0]}</span>
//               </div>
              
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px'
//               }}>
//                 <button style={{
//                   background: 'none',
//                   border: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//                   borderRadius: '8px',
//                   padding: '8px',
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.target.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
//                   e.target.style.color = isDarkMode ? '#3B82F6' : '#1D4ED8';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.target.style.background = 'none';
//                   e.target.style.borderColor = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)';
//                   e.target.style.color = isDarkMode ? '#94A3B8' : '#64748B';
//                 }}>
                  
//                 </button>
                
                
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Content Area */}
//         <div style={{ padding: '32px' }}>
//           {/* Stats Grid */}
//           <div className="stats-grid" style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//             gap: '24px',
//             marginBottom: '32px'
//           }}>
//             {/* Total Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Total Tasks
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.totalTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaTasks size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#10B981',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaArrowUp size={12} />
//                 <span>{stats.totalTasks > 0 ? `${((stats.completedTasks / stats.totalTasks) * 100).toFixed(0)}% completed` : '0% completed'}</span>
//               </div>
//             </div>

//             {/* Completed Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Completed
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.completedTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #10B981, #059669)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCheckCircle size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#10B981',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaArrowUp size={12} />
//                 <span>Excellent progress!</span>
//               </div>
//             </div>

//             {/* In Progress Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     In Progress
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.inProgressTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaClock size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#8B5CF6',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>Keep the momentum!</span>
//               </div>
//             </div>

//             {/* Due Today */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Due Today
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.todayTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCalendarAlt size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#F59E0B',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>{stats.todayTasks > 0 ? 'Focus priorities' : 'All caught up!'}</span>
//               </div>
//             </div>

//             {/* Overdue Tasks (if any) */}
//             {stats.overdueTasks > 0 && (
//               <div className="stat-card" style={{ padding: '24px' }}>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginBottom: '16px'
//                 }}>
//                   <div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       margin: '0 0 4px 0',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.05em'
//                     }}>
//                       Overdue
//                     </h3>
//                     <p style={{
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       fontSize: '32px',
//                       fontWeight: '700',
//                       margin: 0,
//                       lineHeight: 1
//                     }}>
//                       {stats.overdueTasks}
//                     </p>
//                   </div>
//                   <div style={{
//                     width: '56px',
//                     height: '56px',
//                     borderRadius: '12px',
//                     background: 'linear-gradient(135deg, #EF4444, #DC2626)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaExclamationTriangle size={24} />
//                   </div>
//                 </div>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   color: '#EF4444',
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <span>Needs attention</span>
//                 </div>
//               </div>
//             )}

//             {/* Admin Only - Active Users */}
//             {user?.role === "Admin" && (
//               <div className="stat-card" style={{ padding: '24px' }}>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginBottom: '16px'
//                 }}>
//                   <div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       margin: '0 0 4px 0',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.05em'
//                     }}>
//                       Active Users
//                     </h3>
//                     <p style={{
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       fontSize: '32px',
//                       fontWeight: '700',
//                       margin: 0,
//                       lineHeight: 1
//                     }}>
//                       {stats.activeUsers}
//                     </p>
//                   </div>
//                   <div style={{
//                     width: '56px',
//                     height: '56px',
//                     borderRadius: '12px',
//                     background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaUsers size={24} />
//                   </div>
//                 </div>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   color: '#06B6D4',
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <span>Team members</span>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Dashboard Grid */}
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
//             gap: '24px',
//             marginBottom: '32px'
//           }}>
//             {/* Recent Tasks */}
//             <div className="glass-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '20px'
//               }}>
//                 <h2 style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '20px',
//                   fontWeight: '600',
//                   margin: 0
//                 }}>
//                   Recent Tasks
//                 </h2>
//                 <Link 
//                   to="/view-tasks"
//                   style={{
//                     color: '#3B82F6',
//                     textDecoration: 'none',
//                     fontSize: '14px',
//                     fontWeight: '500',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '4px',
//                     transition: 'color 0.2s ease'
//                   }}
//                   onMouseEnter={(e) => e.target.style.color = '#1D4ED8'}
//                   onMouseLeave={(e) => e.target.style.color = '#3B82F6'}
//                 >
//                   View All <FaChevronRight size={12} />
//                 </Link>
//               </div>

//               <div style={{ minHeight: '300px' }}>
//                 {recentTasks.length > 0 ? (
//                   recentTasks.map((task, index) => (
//                     <div key={index} className="task-item">
//                       <div style={{
//                         display: 'flex',
//                         alignItems: 'flex-start',
//                         justifyContent: 'space-between',
//                         marginBottom: '12px'
//                       }}>
//                         <h4 style={{
//                           color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                           fontSize: '16px',
//                           fontWeight: '600',
//                           margin: 0,
//                           flex: 1,
//                           lineHeight: '1.4'
//                         }}>
//                           {task.title || task.taskTitle || 'Untitled Task'}
//                         </h4>
//                         <span style={{
//                           background: getTaskStatusColor(task.status),
//                           color: 'white',
//                           padding: '4px 12px',
//                           borderRadius: '16px',
//                           fontSize: '12px',
//                           fontWeight: '600',
//                           marginLeft: '16px',
//                           whiteSpace: 'nowrap'
//                         }}>
//                           {task.status || 'Pending'}
//                         </span>
//                       </div>

//                       <p style={{
//                         color: isDarkMode ? '#94A3B8' : '#64748B',
//                         fontSize: '14px',
//                         margin: '0 0 12px 0',
//                         lineHeight: '1.5'
//                       }}>
//                         {task.description?.length > 120 
//                           ? task.description.substring(0, 120) + '...' 
//                           : task.description || 'No description available'}
//                       </p>

//                       <div style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'space-between',
//                         fontSize: '12px'
//                       }}>
//                         <div style={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '16px'
//                         }}>
//                           {task.priority && (
//                             <span style={{
//                               display: 'flex',
//                               alignItems: 'center',
//                               gap: '4px',
//                               color: getTaskPriorityColor(task.priority),
//                               fontWeight: '500'
//                             }}>
//                               <div style={{
//                                 width: '6px',
//                                 height: '6px',
//                                 borderRadius: '50%',
//                                 background: getTaskPriorityColor(task.priority)
//                               }} />
//                               {task.priority} Priority
//                             </span>
//                           )}
//                           {task.dueDate && (
//                             <span style={{
//                               color: isDarkMode ? '#94A3B8' : '#64748B',
//                               display: 'flex',
//                               alignItems: 'center',
//                               gap: '4px'
//                             }}>
//                               <FaCalendarAlt size={10} />
//                               {new Date(task.dueDate).toLocaleDateString()}
//                             </span>
//                           )}
//                         </div>
//                         {task.assignedTo && user?.role === "Admin" && (
//                           <span style={{
//                             color: isDarkMode ? '#94A3B8' : '#64748B',
//                             background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
//                             padding: '2px 8px',
//                             borderRadius: '12px',
//                             fontSize: '11px'
//                           }}>
//                             @{task.assignedTo.split('@')[0]}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div style={{
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     height: '300px',
//                     color: isDarkMode ? '#64748B' : '#94A3B8',
//                     textAlign: 'center'
//                   }}>
//                     <div style={{
//                       width: '80px',
//                       height: '80px',
//                       borderRadius: '50%',
//                       background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       marginBottom: '16px'
//                     }}>
//                       <FaTasks size={32} style={{ color: '#3B82F6' }} />
//                     </div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '18px',
//                       fontWeight: '600',
//                       margin: '0 0 8px 0'
//                     }}>
//                       No tasks yet
//                     </h3>
//                     <p style={{
//                       margin: '0 0 20px 0',
//                       fontSize: '14px',
//                       lineHeight: '1.5'
//                     }}>
//                       Start your productivity journey by creating your first task
//                     </p>
//                     <Link 
//                       to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
//                       style={{
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         padding: '12px 24px',
//                         borderRadius: '8px',
//                         textDecoration: 'none',
//                         fontSize: '14px',
//                         fontWeight: '600',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '8px',
//                         transition: 'transform 0.2s ease'
//                       }}
//                       onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
//                       onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
//                     >
//                       <FaPlus size={14} />
//                       Create Task
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Quick Actions & Productivity Tips */}
//             <div className="glass-card" style={{ padding: '24px' }}>
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '600',
//                 margin: '0 0 20px 0'
//               }}>
//                 Quick Actions
//               </h2>

//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '12px',
//                 marginBottom: '32px'
//               }}>
//                 {user?.role === "Admin" ? (
//                   <>
//                     <Link 
//                       to="/assign-tasks"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaPlus size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Assign New Task</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>Create and assign tasks to team members</div>
//                       </div>
//                     </Link>
                    
//                     <Link 
//                       to="/registered-users"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaUsers size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Manage Users</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage team members</div>
//                       </div>
//                     </Link>
//                   </>
//                 ) : (
//                   <>
//                     <Link 
//                       to="/view-tasks"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaTasks size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>My Tasks</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage your assigned tasks</div>
//                       </div>
//                     </Link>
                    
//                     <Link 
//                       to="/send-alerts"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaBell size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Send Alert</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>Notify team members about important updates</div>
//                       </div>
//                     </Link>
//                   </>
//                 )}

//                 {/* Common action for both roles */}
//                 <Link 
//                   to="/view-tasks"
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '12px',
//                     padding: '16px',
//                     borderRadius: '12px',
//                     background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
//                     border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     textDecoration: 'none',
//                     transition: 'all 0.2s ease',
//                     fontWeight: '500'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.target.style.transform = 'translateY(-2px)';
//                     e.target.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)';
//                     e.target.style.borderColor = isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.background = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)';
//                     e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)';
//                   }}
//                 >
//                   <FaChartLine size={18} />
//                   <div>
//                     <div style={{ fontSize: '16px', fontWeight: '600' }}>View Analytics</div>
//                     <div style={{ fontSize: '14px', opacity: 0.7 }}>Track your productivity metrics</div>
//                   </div>
//                 </Link>
//               </div>

//               {/* Productivity Tips */}
//               <div>
//                 <h3 style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   margin: '0 0 16px 0'
//                 }}>
//                   💡 Productivity Tip
//                 </h3>
//                 <div style={{
//                   padding: '16px',
//                   borderRadius: '12px',
//                   background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//                   border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//                   position: 'relative'
//                 }}>
//                   <div style={{
//                     position: 'absolute',
//                     top: '12px',
//                     right: '12px',
//                     width: '8px',
//                     height: '8px',
//                     borderRadius: '50%',
//                     background: '#10B981'
//                   }} />
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '14px',
//                     margin: '0 0 8px 0',
//                     fontWeight: '500',
//                     lineHeight: '1.5'
//                   }}>
//                     {stats.completedTasks === 0 
//                       ? "Start with the most important task first - it sets the tone for a productive day!"
//                       : stats.todayTasks > 0
//                       ? "Focus on today's priorities to maintain momentum and stay on track."
//                       : stats.overdueTasks > 0
//                       ? "Address overdue tasks first to clear your backlog and reduce stress."
//                       : "Great job staying organized! Consider planning tomorrow's tasks to stay ahead."}
//                   </p>
//                   <span style={{
//                     color: '#10B981',
//                     fontSize: '12px',
//                     fontWeight: '600'
//                   }}>
//                     Daily Productivity Boost
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Progress Overview */}
//           <div className="glass-card" style={{
//             padding: '24px',
//             marginBottom: '32px'
//           }}>
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//               marginBottom: '24px'
//             }}>
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '600',
//                 margin: 0
//               }}>
//                 Progress Overview
//               </h2>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '14px'
//               }}>
//                 <FaChartLine size={16} />
//                 <span>Performance Metrics</span>
//               </div>
//             </div>

//             <div style={{
//               display: 'grid',
//               gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//               gap: '20px'
//             }}>
//               {/* Completion Rate */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   position: 'relative'
//                 }}>
//                   <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
//                     <circle
//                       cx="30"
//                       cy="30"
//                       r="25"
//                       stroke={isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}
//                       strokeWidth="4"
//                       fill="transparent"
//                     />
//                     <circle
//                       cx="30"
//                       cy="30"
//                       r="25"
//                       stroke="#3B82F6"
//                       strokeWidth="4"
//                       fill="transparent"
//                       strokeDasharray={`${2 * Math.PI * 25}`}
//                       strokeDashoffset={`${2 * Math.PI * 25 * (1 - (stats.totalTasks > 0 ? stats.completedTasks / stats.totalTasks : 0))}`}
//                       strokeLinecap="round"
//                       style={{ transition: 'stroke-dashoffset 0.3s ease' }}
//                     />
//                   </svg>
//                   <div style={{
//                     position: 'absolute',
//                     top: '50%',
//                     left: '50%',
//                     transform: 'translate(-50%, -50%)',
//                     color: '#3B82F6',
//                     fontSize: '14px',
//                     fontWeight: '700'
//                   }}>
//                     {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%
//                   </div>
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Completion Rate
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.completedTasks} of {stats.totalTasks} tasks
//                 </div>
//               </div>

//               {/* Today's Focus */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   borderRadius: '50%',
//                   background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCalendarAlt size={24} />
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Today's Focus
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.todayTasks} task{stats.todayTasks !== 1 ? 's' : ''} due today
//                 </div>
//               </div>

//               {/* Team Performance (Admin only) */}
//               {user?.role === "Admin" && (
//                 <div style={{
//                   padding: '20px',
//                   borderRadius: '12px',
//                   background: isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)',
//                   border: `1px solid ${isDarkMode ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)'}`,
//                   textAlign: 'center'
//                 }}>
//                   <div style={{
//                     width: '60px',
//                     height: '60px',
//                     margin: '0 auto 12px',
//                     borderRadius: '50%',
//                     background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaUsers size={24} />
//                   </div>
//                   <div style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '16px',
//                     fontWeight: '600',
//                     marginBottom: '4px'
//                   }}>
//                     Team Size
//                   </div>
//                   <div style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '12px'
//                   }}>
//                     {stats.activeUsers} active member{stats.activeUsers !== 1 ? 's' : ''}
//                   </div>
//                 </div>
//               )}

//               {/* Efficiency Score */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   borderRadius: '50%',
//                   background: 'linear-gradient(135deg, #10B981, #059669)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaArrowUp size={24} />
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Efficiency
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.overdueTasks === 0 && stats.todayTasks <= 3 ? 'Excellent' : 
//                    stats.overdueTasks <= 2 ? 'Good' : 'Needs Focus'}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Welcome Message / Call to Action */}
//           <div className="glass-card" style={{
//             padding: '32px',
//             textAlign: 'center',
//             background: isDarkMode 
//               ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))' 
//               : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
//             border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//             position: 'relative',
//             overflow: 'hidden'
//           }}>
//             <div style={{
//               position: 'absolute',
//               top: '-50%',
//               right: '-50%',
//               width: '200%',
//               height: '200%',
//               background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
//               pointerEvents: 'none'
//             }} />
            
//             <div style={{ position: 'relative', zIndex: 1 }}>
//               <div style={{
//                 fontSize: '4rem',
//                 marginBottom: '16px'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 ? '🎉' :
//                  stats.todayTasks === 0 && stats.overdueTasks === 0 ? '✨' :
//                  stats.completedTasks > 0 ? '🚀' : '💪'}
//               </div>
              
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '24px',
//                 fontWeight: '700',
//                 margin: '0 0 12px 0'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
//                   ? "Outstanding! All tasks completed!"
//                   : stats.todayTasks === 0 && stats.overdueTasks === 0
//                   ? "You're all caught up!"
//                   : stats.completedTasks > 0
//                   ? "Great progress! Keep it up!"
//                   : "Ready to start your productive day?"}
//               </h2>
              
//               <p style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '16px',
//                 margin: '0 0 24px 0',
//                 maxWidth: '500px',
//                 marginLeft: 'auto',
//                 marginRight: 'auto',
//                 lineHeight: '1.5'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
//                   ? "Congratulations on completing all your tasks! Time to plan what's next."
//                   : stats.todayTasks === 0 && stats.overdueTasks === 0
//                   ? "No urgent tasks today. Perfect time to plan ahead or tackle some long-term goals."
//                   : stats.overdueTasks > 0
//                   ? `You have ${stats.overdueTasks} overdue task${stats.overdueTasks > 1 ? 's' : ''}. Let's get them sorted!`
//                   : "Your task dashboard is ready. Let's make today productive and achieve your goals!"}
//               </p>
              
//               <div style={{
//                 display: 'flex',
//                 gap: '12px',
//                 justifyContent: 'center',
//                 flexWrap: 'wrap'
//               }}>
//                 <Link 
//                   to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
//                   style={{
//                     background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                     color: 'white',
//                     padding: '16px 32px',
//                     borderRadius: '12px',
//                     textDecoration: 'none',
//                     fontSize: '16px',
//                     fontWeight: '600',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                     transition: 'all 0.2s ease',
//                     boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.target.style.transform = 'translateY(-2px)';
//                     e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
//                   }}
//                 >
//                   {stats.totalTasks === 0 ? <FaPlus size={18} /> : <FaTasks size={18} />}
//                   {stats.totalTasks === 0 
//                     ? "Create First Task" 
//                     : user?.role === "Admin" 
//                     ? "Manage Tasks" 
//                     : "View My Tasks"}
//                 </Link>
                
//                 {stats.totalTasks > 0 && (
//                   <Link 
//                     to="/send-alerts"
//                     style={{
//                       background: 'transparent',
//                       border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)'}`,
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       padding: '14px 28px',
//                       borderRadius: '12px',
//                       textDecoration: 'none',
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: '8px',
//                       transition: 'all 0.2s ease'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.target.style.transform = 'translateY(-2px)';
//                       e.target.style.borderColor = '#3B82F6';
//                       e.target.style.color = '#3B82F6';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.target.style.transform = 'translateY(0)';
//                       e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)';
//                       e.target.style.color = isDarkMode ? '#F1F5F9' : '#1E293B';
//                     }}
//                   >
//                     <FaBell size={18} />
//                     Send Alert
//                   </Link>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default HomePage;




































/////////////////////
















// import React, { useEffect, useState, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { 
//   FaUserCircle, 
//   FaSignOutAlt, 
//   FaTasks, 
//   FaBell, 
//   FaUsers, 
//   FaChartLine,
//   FaCalendarAlt,
//   FaClock,
//   FaCheckCircle,
//   FaExclamationTriangle,
//   FaSun,
//   FaMoon,
//   FaCog,
//   FaPlus,
//   FaArrowUp,
//   FaHome,
//   FaChevronRight,
//   FaBars,
//   FaTimes,
//   FaChartBar,
//   FaInbox,
//   FaClipboardList,
//   FaEye
// } from 'react-icons/fa';
// import './Homepage.css'

// const HomePage = () => {
//   const navigate = useNavigate();
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const savedTheme = localStorage.getItem("darkMode");
//     return savedTheme ? JSON.parse(savedTheme) : false;
//   });
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [stats, setStats] = useState({
//     totalTasks: 0,
//     completedTasks: 0,
//     pendingAlerts: 0,
//     activeUsers: 0,
//     overdueTasks: 0,
//     todayTasks: 0,
//     inProgressTasks: 0,
//     unreadAlerts: 0
//   });
//   const [user, setUser] = useState(null);
//   const [recentTasks, setRecentTasks] = useState([]);
//   const [recentAlerts, setRecentAlerts] = useState([]);
//   const profileMenuRef = useRef(null);
//   const notificationMenuRef = useRef(null);

//   // Navigation items based on user role
//   const getNavigationItems = () => {
//     const baseItems = [
//       { path: '/', icon: FaHome, label: 'Dashboard', active: true },
//     ];

//     if (user?.role === "Admin") {
//       return [
//         ...baseItems,
//         { path: '/assign-tasks', icon: FaPlus, label: 'Assign Tasks' },
//         { path: '/view-tasks', icon: FaClipboardList, label: 'All Tasks' },
//         { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
//         { path: '/receive-alerts', icon: FaInbox, label: 'Receive Alerts' },
//         { path: '/registered-users', icon: FaUsers, label: 'Manage Users' },
//         { path: '/analytics', icon: FaChartBar, label: 'Analytics' },
//       ];
//     } else {
//       return [
//         ...baseItems,
//         { path: '/view-tasks', icon: FaTasks, label: 'My Tasks' },
//         { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
//         { path: '/receive-alerts', icon: FaInbox, label: 'My Alerts' },
//         { path: '/calendar', icon: FaCalendarAlt, label: 'Calendar' },
//       ];
//     }
//   };

//   // Check authentication and load user data
//   useEffect(() => {
//     try {
//       const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//       if (!loggedInUser) {
//         navigate("/login");
//         return;
//       }
//       setUser(loggedInUser);

//       // Load tasks and calculate stats
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//       const myTasks = loggedInUser.role === "Admin"
//         ? allTasks
//         : allTasks.filter((task) => task.assignedTo === loggedInUser.email);

//       const totalTasks = myTasks.length;
//       const completedTasks = myTasks.filter((task) => task.status === "Completed").length;
//       const inProgressTasks = myTasks.filter((task) => task.status === "In Progress").length;
//       const pendingAlerts = myTasks.filter((task) => task.status === "Pending").length;
//       const overdueTasks = myTasks.filter((task) => {
//         if (task.dueDate) {
//           const dueDate = new Date(task.dueDate);
//           return dueDate < new Date() && task.status !== "Completed";
//         }
//         return false;
//       }).length;

//       const today = new Date().toISOString().split('T')[0];
//       const todayTasks = myTasks.filter((task) => {
//         if (task.dueDate) {
//           const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
//           return taskDate === today;
//         }
//         return false;
//       }).length;
      
//       // Get active users count (for admin)
//       const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//       const activeUsers = allUsers.length;

//       // Get alerts for user
//       const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//       let userAlerts = [];
//       if (loggedInUser.role === "Admin") {
//         userAlerts = allAlerts;
//       } else {
//         userAlerts = allAlerts.filter(
//           alert => 
//             alert.recipient === loggedInUser.email || 
//             alert.recipient === "All Users" ||
//             alert.assignedTo === loggedInUser.email
//         );
//       }
      
//       const unreadAlerts = userAlerts.filter(alert => !alert.isRead).length;
//       const recentAlertsData = userAlerts
//         .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
//         .slice(0, 5);
//       setRecentAlerts(recentAlertsData);

//       // Get recent tasks (last 4)
//       const sortedTasks = myTasks
//         .sort((a, b) => new Date(b.createdAt || b.assignedDate || 0) - new Date(a.createdAt || a.assignedDate || 0))
//         .slice(0, 4);

//       setStats({ 
//         totalTasks, 
//         completedTasks, 
//         pendingAlerts, 
//         activeUsers, 
//         overdueTasks, 
//         todayTasks, 
//         inProgressTasks,
//         unreadAlerts 
//       });
//       setRecentTasks(sortedTasks);
//     } catch (error) {
//       console.error("Error loading user data:", error);
//       localStorage.removeItem("loggedInUser");
//       navigate("/login");
//     }
//   }, [navigate]);

//   // Update time every minute
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
    
//     return () => clearInterval(timer);
//   }, []);

//   // Save theme to localStorage when it changes
//   useEffect(() => {
//     localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    
//     if (isDarkMode) {
//       document.body.classList.add('dark-theme');
//     } else {
//       document.body.classList.remove('dark-theme');
//     }
//   }, [isDarkMode]);

//   // Close menus on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
//         setShowProfileMenu(false);
//       }
//       if (notificationMenuRef.current && !notificationMenuRef.current.contains(e.target)) {
//         setShowNotifications(false);
//       }
//     };
    
//     if (showProfileMenu || showNotifications) {
//       document.addEventListener("mousedown", handler);
//       return () => document.removeEventListener("mousedown", handler);
//     }
//   }, [showProfileMenu, showNotifications]);

//   const handleLogout = () => {
//     try {
//       localStorage.removeItem("loggedInUser");
//       document.body.classList.remove('dark-theme');
//       setUser(null);
//       navigate("/login");
//     } catch (error) {
//       console.error("Error during logout:", error);
//       navigate("/login");
//     }
//   };

//   const toggleTheme = () => {
//     setIsDarkMode(prev => !prev);
//     setShowProfileMenu(false);
//   };

//   const formatTime = (date) => {
//     try {
//       return date.toLocaleTimeString([], { 
//         hour: '2-digit', 
//         minute: '2-digit',
//         hour12: true 
//       });
//     } catch (error) {
//       return new Date().toLocaleTimeString();
//     }
//   };

//   const formatDate = (date) => {
//     try {
//       return date.toLocaleDateString([], { 
//         weekday: 'long', 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric' 
//       });
//     } catch (error) {
//       return new Date().toLocaleDateString();
//     }
//   };

//   const getGreeting = () => {
//     const hour = currentTime.getHours();
//     if (hour < 12) return "Good Morning";
//     if (hour < 17) return "Good Afternoon";
//     return "Good Evening";
//   };

//   const getTaskPriorityColor = (priority) => {
//     switch(priority?.toLowerCase()) {
//       case 'high': return '#EF4444';
//       case 'medium': return '#F59E0B';
//       case 'low': return '#10B981';
//       default: return '#6B7280';
//     }
//   };

//   const getTaskStatusColor = (status) => {
//     switch(status?.toLowerCase()) {
//       case 'completed': return '#10B981';
//       case 'in progress': return '#3B82F6';
//       case 'pending': return '#F59E0B';
//       default: return '#6B7280';
//     }
//   };

//   if (!user) {
//     return (
//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: '100vh',
//         background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
//         color: 'white',
//         fontSize: '16px',
//         fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
//       }}>
//         <div style={{
//           textAlign: 'center',
//           padding: '2rem',
//           borderRadius: '16px',
//           background: 'rgba(255,255,255,0.05)',
//           backdropFilter: 'blur(10px)',
//           border: '1px solid rgba(255,255,255,0.1)'
//         }}>
//           <div className="spinner" style={{
//             width: '32px',
//             height: '32px',
//             border: '3px solid rgba(255,255,255,0.1)',
//             borderTop: '3px solid #3B82F6',
//             borderRadius: '50%',
//             animation: 'spin 1s linear infinite',
//             margin: '0 auto 1rem'
//           }}></div>
//           Loading Dashboard...
//         </div>
//         <style>{`
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }
//         `}</style>
//       </div>
//     );
//   }

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: isDarkMode ? '#0F172A' : '#F8FAFC',
//       fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
//       display: 'flex'
//     }}>
//       <style>{`
//         * {
//           box-sizing: border-box;
//         }
        
//         .sidebar-content::-webkit-scrollbar {
//           width: 6px;
//         }
        
//         .sidebar-content::-webkit-scrollbar-track {
//           background: ${isDarkMode ? 'rgba(51, 65, 85, 0.1)' : 'rgba(226, 232, 240, 0.3)'};
//           border-radius: 3px;
//         }
        
//         .sidebar-content::-webkit-scrollbar-thumb {
//           background: ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.5)'};
//           border-radius: 3px;
//         }
        
//         .sidebar-item {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           padding: 12px 16px;
//           margin: 4px 12px;
//           border-radius: 8px;
//           color: ${isDarkMode ? '#94A3B8' : '#64748B'};
//           text-decoration: none;
//           font-weight: 500;
//           font-size: 14px;
//           transition: all 0.2s ease;
//           position: relative;
//         }
        
//         .sidebar-item:hover {
//           background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
//           color: ${isDarkMode ? '#E2E8F0' : '#1E293B'};
//           transform: translateX(4px);
//         }
        
//         .sidebar-item.active {
//           background: linear-gradient(135deg, #3B82F6, #1D4ED8);
//           color: white;
//           box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
//         }
        
//         .stat-card {
//           background: ${isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)'};
//           backdrop-filter: blur(20px);
//           border-radius: 16px;
//           border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
//           box-shadow: ${isDarkMode 
//             ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
//             : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
//           transition: all 0.3s ease;
//         }
        
//         .stat-card:hover {
//           transform: translateY(-4px);
//           box-shadow: ${isDarkMode 
//             ? '0 20px 25px -5px rgba(0, 0, 0, 0.4)' 
//             : '0 20px 25px -5px rgba(0, 0, 0, 0.15)'};
//         }
        
//         .glass-card {
//           background: ${isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)'};
//           backdrop-filter: blur(20px);
//           border-radius: 16px;
//           border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
//           box-shadow: ${isDarkMode 
//             ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
//             : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
//           transition: all 0.3s ease;
//         }
        
//         .task-item {
//           padding: 16px;
//           border-radius: 12px;
//           background: ${isDarkMode ? 'rgba(15, 23, 42, 0.4)' : 'rgba(248, 250, 252, 0.6)'};
//           border: 1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'};
//           margin-bottom: 12px;
//           transition: all 0.2s ease;
//         }
        
//         .task-item:hover {
//           transform: translateX(4px);
//           border-color: ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)'};
//           background: ${isDarkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(59, 130, 246, 0.02)'};
//         }
        
//         .notification-dropdown {
//           position: absolute;
//           top: calc(100% + 8px);
//           right: 0;
//           background: ${isDarkMode ? '#1E293B' : '#FFFFFF'};
//           border-radius: 12px;
//           box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15);
//           border: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
//           width: 380px;
//           max-height: 500px;
//           z-index: 1000;
//           overflow: hidden;
//           display: flex;
//           flex-direction: column;
//         }
        
//         .notification-header {
//           padding: 16px;
//           border-bottom: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }
        
//         .notification-body {
//           overflow-y: auto;
//           max-height: 400px;
//         }
        
//         .notification-item {
//           padding: 12px 16px;
//           border-bottom: 1px solid ${isDarkMode ? '#334155' : '#F1F5F9'};
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }
        
//         .notification-item:hover {
//           background: ${isDarkMode ? '#334155' : '#F8FAFC'};
//         }
        
//         .notification-item.unread {
//           background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
//         }
        
//         @media (max-width: 768px) {
//           .stats-grid {
//             grid-template-columns: 1fr 1fr !important;
//           }
//           .notification-dropdown {
//             width: 320px;
//           }
//         }
        
//         @media (max-width: 640px) {
//           .stats-grid {
//             grid-template-columns: 1fr !important;
//           }
//         }
//       `}</style>

//       {/* Sidebar Toggle */}
//       <button 
//         onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
//         style={{
//           position: 'fixed',
//           top: '20px',
//           left: sidebarCollapsed ? '20px' : '280px',
//           zIndex: 1001,
//           background: isDarkMode ? '#1E293B' : '#FFFFFF',
//           border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
//           borderRadius: '8px',
//           padding: '8px',
//           cursor: 'pointer',
//           transition: 'all 0.3s ease',
//           color: isDarkMode ? '#94A3B8' : '#64748B'
//         }}
//       >
//         {sidebarCollapsed ? <FaBars size={16} /> : <FaTimes size={16} />}
//       </button>

//       {/* Sidebar */}
//       <nav style={{
//         width: sidebarCollapsed ? '0px' : '280px',
//         background: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
//         backdropFilter: 'blur(20px)',
//         borderRight: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//         height: '100vh',
//         position: 'fixed',
//         left: 0,
//         top: 0,
//         zIndex: 1000,
//         transition: 'all 0.3s ease',
//         overflow: 'hidden',
//         display: 'flex',
//         flexDirection: 'column'
//       }}>
//         {/* Logo */}
//         <div style={{
//           padding: '24px 20px',
//           borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <div style={{
//               width: '36px',
//               height: '36px',
//               background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//               borderRadius: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               color: 'white',
//               fontSize: '18px',
//               fontWeight: '700'
//             }}>T</div>
//             <div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '18px',
//                 fontWeight: '700'
//               }}>TaskFlow Pro</div>
//               <div style={{
//                 color: isDarkMode ? '#64748B' : '#94A3B8',
//                 fontSize: '12px'
//               }}>Enterprise Edition</div>
//             </div>
//           </div>
//         </div>

//         {/* Navigation */}
//         <div className="sidebar-content" style={{
//           flex: 1,
//           overflowY: 'auto',
//           paddingTop: '16px',
//           paddingBottom: '16px'
//         }}>
//           <div style={{
//             color: isDarkMode ? '#64748B' : '#94A3B8',
//             fontSize: '11px',
//             fontWeight: '600',
//             textTransform: 'uppercase',
//             padding: '0 24px 8px'
//           }}>Main Menu</div>
//           {getNavigationItems().map((item, index) => (
//             <Link key={index} to={item.path} className={`sidebar-item ${item.active ? 'active' : ''}`}>
//               <item.icon size={18} />
//               <span>{item.label}</span>
//             </Link>
//           ))}
          
//           {/* Mini Stats */}
//           <div style={{
//             color: isDarkMode ? '#64748B' : '#94A3B8',
//             fontSize: '11px',
//             fontWeight: '600',
//             textTransform: 'uppercase',
//             padding: '24px 24px 8px'
//           }}>Quick Stats</div>
          
//           <div style={{ padding: '0 16px' }}>
//             <div style={{
//               background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//               border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//               borderRadius: '12px',
//               padding: '16px',
//               marginBottom: '12px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 marginBottom: '8px'
//               }}>
//                 <span style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>Tasks Completed</span>
//                 <FaCheckCircle size={14} color="#3B82F6" />
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '700'
//               }}>{stats.completedTasks}</div>
//             </div>
            
//             <div style={{
//               background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//               border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//               borderRadius: '12px',
//               padding: '16px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 marginBottom: '8px'
//               }}>
//                 <span style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>Due Today</span>
//                 <FaClock size={14} color="#10B981" />
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '700'
//               }}>{stats.todayTasks}</div>
//             </div>
//           </div>
//         </div>

//         {/* User Profile */}
//         <div style={{
//           padding: '16px',
//           borderTop: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//         }}>
//           <div 
//             ref={profileMenuRef}
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '12px',
//               padding: '12px',
//               borderRadius: '12px',
//               background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(248, 250, 252, 0.8)',
//               cursor: 'pointer',
//               position: 'relative'
//             }}
//             onClick={() => setShowProfileMenu(!showProfileMenu)}
//           >
//             <div style={{
//               width: '40px',
//               height: '40px',
//               borderRadius: '50%',
//               background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               color: 'white',
//               fontSize: '16px',
//               fontWeight: '600'
//             }}>
//               {(user?.name || user?.username || 'U')[0].toUpperCase()}
//             </div>
//             <div style={{ flex: 1, minWidth: 0 }}>
//               <div style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '14px',
//                 fontWeight: '600',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//                 whiteSpace: 'nowrap'
//               }}>
//                 {user?.name || user?.username || 'User'}
//               </div>
//               <div style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '12px'
//               }}>
//                 {user?.role || 'User'}
//               </div>
//             </div>
//             <FaChevronRight 
//               size={12} 
//               color={isDarkMode ? '#64748B' : '#94A3B8'}
//               style={{
//                 transform: showProfileMenu ? 'rotate(90deg)' : 'rotate(0)',
//                 transition: 'transform 0.2s'
//               }}
//             />
            
//             {showProfileMenu && (
//               <div style={{
//                 position: 'absolute',
//                 bottom: '100%',
//                 left: 0,
//                 right: 0,
//                 marginBottom: '8px',
//                 background: isDarkMode ? '#1E293B' : '#FFFFFF',
//                 borderRadius: '12px',
//                 boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
//                 border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
//                 overflow: 'hidden'
//               }}>
//                 <div style={{
//                   padding: '14px 18px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '12px',
//                   cursor: 'pointer',
//                   color: isDarkMode ? '#F1F5F9' : '#334155',
//                   borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <FaUserCircle /> Profile Settings
//                 </div>
//                 <div 
//                   onClick={toggleTheme}
//                   style={{
//                     padding: '14px 18px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '12px',
//                     cursor: 'pointer',
//                     color: isDarkMode ? '#F1F5F9' : '#334155',
//                     borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
//                     fontSize: '14px',
//                     fontWeight: '500'
//                   }}
//                 >
//                   {isDarkMode ? <FaSun /> : <FaMoon />}
//                   {isDarkMode ? 'Light Mode' : 'Dark Mode'}
//                 </div>
//                 <div style={{
//                   padding: '14px 18px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '12px',
//                   cursor: 'pointer',
//                   color: isDarkMode ? '#F1F5F9' : '#334155',
//                   borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <FaCog /> Preferences
//                 </div>
//                 <div 
//                   onClick={handleLogout}
//                   style={{
//                     padding: '14px 18px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '12px',
//                     cursor: 'pointer',
//                     color: '#EF4444',
//                     fontSize: '14px',
//                     fontWeight: '500'
//                   }}
//                 >
//                   <FaSignOutAlt /> Sign Out
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main style={{
//         flex: 1,
//         marginLeft: sidebarCollapsed ? '0px' : '280px',
//         transition: 'margin-left 0.3s ease',
//         background: isDarkMode 
//           ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
//           : 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
//         minHeight: '100vh'
//       }}>
//         {/* Top Header */}
//         <header style={{
//           background: isDarkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
//           backdropFilter: 'blur(20px)',
//           borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//           padding: '20px 32px',
//           position: 'sticky',
//           top: 0,
//           zIndex: 100
//         }}>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>
//             <div>
//               <h1 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '28px',
//                 fontWeight: '700',
//                 margin: '0 0 4px 0'
//               }}>
//                 {getGreeting()}, {user?.name || user?.username || 'User'}! 👋
//               </h1>
//               <p style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '16px',
//                 margin: 0
//               }}>
//                 Ready to be productive today? Let's get things done.
//               </p>
//             </div>
            
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '20px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaClock size={16} />
//                 <span>{formatTime(currentTime)}</span>
//                 <span style={{ opacity: 0.5 }}>•</span>
//                 <span>{formatDate(currentTime).split(',')[0]}</span>
//               </div>
              
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px'
//               }}>
//                 {/* Notification Button */}
//                 <div 
//                   ref={notificationMenuRef}
//                   style={{ position: 'relative' }}
//                 >
//                   <button 
//                     onClick={() => setShowNotifications(!showNotifications)}
//                     style={{
//                       background: 'none',
//                       border: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
//                       borderRadius: '8px',
//                       padding: '8px',
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       cursor: 'pointer',
//                       transition: 'all 0.2s ease',
//                       position: 'relative'
//                     }}
//                   >
//                     <FaBell size={16} />
//                     {stats.unreadAlerts > 0 && (
//                       <span style={{
//                         position: 'absolute',
//                         top: '-4px',
//                         right: '-4px',
//                         background: '#EF4444',
//                         color: 'white',
//                         borderRadius: '50%',
//                         width: '18px',
//                         height: '18px',
//                         fontSize: '10px',
//                         fontWeight: '600',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center'
//                       }}>
//                         {stats.unreadAlerts}
//                       </span>
//                     )}
//                   </button>
                  
//                   {/* Notification Dropdown */}
//                   {showNotifications && (
//                     <div className="notification-dropdown">
//                       <div className="notification-header">
//                         <div>
//                           <h3 style={{
//                             color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                             fontSize: '16px',
//                             fontWeight: '600',
//                             margin: 0
//                           }}>Notifications</h3>
//                           <p style={{
//                             color: isDarkMode ? '#94A3B8' : '#64748B',
//                             fontSize: '12px',
//                             margin: '4px 0 0 0'
//                           }}>
//                             {stats.unreadAlerts} unread
//                           </p>
//                         </div>
//                         <Link 
//                           to="/receive-alerts"
//                           style={{
//                             color: '#3B82F6',
//                             fontSize: '12px',
//                             textDecoration: 'none',
//                             fontWeight: '600',
//                             display: 'flex',
//                             alignItems: 'center',
//                             gap: '4px'
//                           }}
//                         >
//                           View All <FaEye size={12} />
//                         </Link>
//                       </div>
                      
//                       <div className="notification-body">
//                         {recentAlerts.length > 0 ? (
//                           recentAlerts.map((alert, index) => (
//                             <div 
//                               key={index}
//                               className={`notification-item ${alert.isRead ? '' : 'unread'}`}
//                               onClick={() => navigate('/receive-alerts')}
//                             >
//                               <div style={{
//                                 display: 'flex',
//                                 alignItems: 'flex-start',
//                                 gap: '12px'
//                               }}>
//                                 <div style={{
//                                   width: '32px',
//                                   height: '32px',
//                                   borderRadius: '8px',
//                                   background: alert.isRead 
//                                     ? (isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.1)')
//                                     : 'linear-gradient(135deg, #F59E0B, #D97706)',
//                                   display: 'flex',
//                                   alignItems: 'center',
//                                   justifyContent: 'center',
//                                   color: alert.isRead ? (isDarkMode ? '#94A3B8' : '#64748B') : 'white',
//                                   flexShrink: 0
//                                 }}>
//                                   <FaBell size={14} />
//                                 </div>
//                                 <div style={{ flex: 1, minWidth: 0 }}>
//                                   <div style={{
//                                     display: 'flex',
//                                     alignItems: 'center',
//                                     gap: '8px',
//                                     marginBottom: '4px'
//                                   }}>
//                                     <span style={{
//                                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                                       fontSize: '13px',
//                                       fontWeight: '600'
//                                     }}>
//                                       {alert.sender || alert.senderName || 'System'}
//                                     </span>
//                                     {!alert.isRead && (
//                                       <span style={{
//                                         width: '6px',
//                                         height: '6px',
//                                         borderRadius: '50%',
//                                         background: '#F59E0B'
//                                       }} />
//                                     )}
//                                   </div>
//                                   <p style={{
//                                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                                     fontSize: '12px',
//                                     margin: '0 0 4px 0',
//                                     overflow: 'hidden',
//                                     textOverflow: 'ellipsis',
//                                     whiteSpace: 'nowrap'
//                                   }}>
//                                     {alert.message}
//                                   </p>
//                                   <span style={{
//                                     color: isDarkMode ? '#64748B' : '#94A3B8',
//                                     fontSize: '11px'
//                                   }}>
//                                     {alert.timestamp}
//                                   </span>
//                                 </div>
//                               </div>
//                             </div>
//                           ))
//                         ) : (
//                           <div style={{
//                             padding: '40px 20px',
//                             textAlign: 'center',
//                             color: isDarkMode ? '#64748B' : '#94A3B8'
//                           }}>
//                             <FaBell size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
//                             <p style={{ margin: 0, fontSize: '14px' }}>No notifications yet</p>
//                           </div>
//                         )}
//                       </div>
                      
//                       {recentAlerts.length > 0 && (
//                         <div style={{
//                           padding: '12px 16px',
//                           borderTop: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
//                           textAlign: 'center'
//                         }}>
//                           <Link 
//                             to="/receive-alerts"
//                             style={{
//                               color: '#3B82F6',
//                               fontSize: '13px',
//                               textDecoration: 'none',
//                               fontWeight: '600'
//                             }}
//                           >
//                             View All Notifications
//                           </Link>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>
                
//                 {/* Logout Button */}
//                 <button 
//                   onClick={handleLogout}
//                   style={{
//                     background: 'linear-gradient(135deg, #EF4444, #DC2626)',
//                     border: 'none',
//                     borderRadius: '8px',
//                     padding: '8px 16px',
//                     color: 'white',
//                     cursor: 'pointer',
//                     transition: 'all 0.2s ease',
//                     fontSize: '14px',
//                     fontWeight: '500',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px'
//                   }}
//                 >
//                   <FaSignOutAlt size={14} />
//                   Logout
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Content Area */}
//         <div style={{ padding: '32px' }}>
//           {/* Stats Grid */}
//           <div className="stats-grid" style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//             gap: '24px',
//             marginBottom: '32px'
//           }}>
//             {/* Total Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Total Tasks
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.totalTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaTasks size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#10B981',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaArrowUp size={12} />
//                 <span>{stats.totalTasks > 0 ? `${((stats.completedTasks / stats.totalTasks) * 100).toFixed(0)}% completed` : '0% completed'}</span>
//               </div>
//             </div>

//             {/* Completed Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Completed
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.completedTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #10B981, #059669)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCheckCircle size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#10B981',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <FaArrowUp size={12} />
//                 <span>Excellent progress!</span>
//               </div>
//             </div>

//             {/* In Progress Tasks */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     In Progress
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.inProgressTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaClock size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#8B5CF6',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>Keep the momentum!</span>
//               </div>
//             </div>

//             {/* Due Today */}
//             <div className="stat-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '16px'
//               }}>
//                 <div>
//                   <h3 style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     margin: '0 0 4px 0',
//                     textTransform: 'uppercase',
//                     letterSpacing: '0.05em'
//                   }}>
//                     Due Today
//                   </h3>
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '32px',
//                     fontWeight: '700',
//                     margin: 0,
//                     lineHeight: 1
//                   }}>
//                     {stats.todayTasks}
//                   </p>
//                 </div>
//                 <div style={{
//                   width: '56px',
//                   height: '56px',
//                   borderRadius: '12px',
//                   background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCalendarAlt size={24} />
//                 </div>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: '#F59E0B',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>{stats.todayTasks > 0 ? 'Focus priorities' : 'All caught up!'}</span>
//               </div>
//             </div>

//             {/* Overdue Tasks */}
//             {stats.overdueTasks > 0 && (
//               <div className="stat-card" style={{ padding: '24px' }}>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginBottom: '16px'
//                 }}>
//                   <div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       margin: '0 0 4px 0',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.05em'
//                     }}>
//                       Overdue
//                     </h3>
//                     <p style={{
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       fontSize: '32px',
//                       fontWeight: '700',
//                       margin: 0,
//                       lineHeight: 1
//                     }}>
//                       {stats.overdueTasks}
//                     </p>
//                   </div>
//                   <div style={{
//                     width: '56px',
//                     height: '56px',
//                     borderRadius: '12px',
//                     background: 'linear-gradient(135deg, #EF4444, #DC2626)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaExclamationTriangle size={24} />
//                   </div>
//                 </div>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   color: '#EF4444',
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <span>Needs attention</span>
//                 </div>
//               </div>
//             )}

//             {/* Admin Only - Active Users */}
//             {user?.role === "Admin" && (
//               <div className="stat-card" style={{ padding: '24px' }}>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   marginBottom: '16px'
//                 }}>
//                   <div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       margin: '0 0 4px 0',
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.05em'
//                     }}>
//                       Active Users
//                     </h3>
//                     <p style={{
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       fontSize: '32px',
//                       fontWeight: '700',
//                       margin: 0,
//                       lineHeight: 1
//                     }}>
//                       {stats.activeUsers}
//                     </p>
//                   </div>
//                   <div style={{
//                     width: '56px',
//                     height: '56px',
//                     borderRadius: '12px',
//                     background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaUsers size={24} />
//                   </div>
//                 </div>
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   color: '#06B6D4',
//                   fontSize: '14px',
//                   fontWeight: '500'
//                 }}>
//                   <span>Team members</span>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Dashboard Grid */}
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
//             gap: '24px',
//             marginBottom: '32px'
//           }}>
//             {/* Recent Tasks */}
//             <div className="glass-card" style={{ padding: '24px' }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 marginBottom: '20px'
//               }}>
//                 <h2 style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '20px',
//                   fontWeight: '600',
//                   margin: 0
//                 }}>
//                   Recent Tasks
//                 </h2>
//                 <Link 
//                   to="/view-tasks"
//                   style={{
//                     color: '#3B82F6',
//                     textDecoration: 'none',
//                     fontSize: '14px',
//                     fontWeight: '500',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '4px'
//                   }}
//                 >
//                   View All <FaChevronRight size={12} />
//                 </Link>
//               </div>

//               <div style={{ minHeight: '300px' }}>
//                 {recentTasks.length > 0 ? (
//                   recentTasks.map((task, index) => (
//                     <div key={index} className="task-item">
//                       <div style={{
//                         display: 'flex',
//                         alignItems: 'flex-start',
//                         justifyContent: 'space-between',
//                         marginBottom: '12px'
//                       }}>
//                         <h4 style={{
//                           color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                           fontSize: '16px',
//                           fontWeight: '600',
//                           margin: 0,
//                           flex: 1,
//                           lineHeight: '1.4'
//                         }}>
//                           {task.title || task.taskTitle || 'Untitled Task'}
//                         </h4>
//                         <span style={{
//                           background: getTaskStatusColor(task.status),
//                           color: 'white',
//                           padding: '4px 12px',
//                           borderRadius: '16px',
//                           fontSize: '12px',
//                           fontWeight: '600',
//                           marginLeft: '16px',
//                           whiteSpace: 'nowrap'
//                         }}>
//                           {task.status || 'Pending'}
//                         </span>
//                       </div>

//                       <p style={{
//                         color: isDarkMode ? '#94A3B8' : '#64748B',
//                         fontSize: '14px',
//                         margin: '0 0 12px 0',
//                         lineHeight: '1.5'
//                       }}>
//                         {task.description?.length > 120 
//                           ? task.description.substring(0, 120) + '...' 
//                           : task.description || 'No description available'}
//                       </p>

//                       <div style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'space-between',
//                         fontSize: '12px'
//                       }}>
//                         <div style={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '16px'
//                         }}>
//                           {task.priority && (
//                             <span style={{
//                               display: 'flex',
//                               alignItems: 'center',
//                               gap: '4px',
//                               color: getTaskPriorityColor(task.priority),
//                               fontWeight: '500'
//                             }}>
//                               <div style={{
//                                 width: '6px',
//                                 height: '6px',
//                                 borderRadius: '50%',
//                                 background: getTaskPriorityColor(task.priority)
//                               }} />
//                               {task.priority} Priority
//                             </span>
//                           )}
//                           {task.dueDate && (
//                             <span style={{
//                               color: isDarkMode ? '#94A3B8' : '#64748B',
//                               display: 'flex',
//                               alignItems: 'center',
//                               gap: '4px'
//                             }}>
//                               <FaCalendarAlt size={10} />
//                               {new Date(task.dueDate).toLocaleDateString()}
//                             </span>
//                           )}
//                         </div>
//                         {task.assignedTo && user?.role === "Admin" && (
//                           <span style={{
//                             color: isDarkMode ? '#94A3B8' : '#64748B',
//                             background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
//                             padding: '2px 8px',
//                             borderRadius: '12px',
//                             fontSize: '11px'
//                           }}>
//                             @{task.assignedTo.split('@')[0]}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div style={{
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     height: '300px',
//                     color: isDarkMode ? '#64748B' : '#94A3B8',
//                     textAlign: 'center'
//                   }}>
//                     <div style={{
//                       width: '80px',
//                       height: '80px',
//                       borderRadius: '50%',
//                       background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       marginBottom: '16px'
//                     }}>
//                       <FaTasks size={32} style={{ color: '#3B82F6' }} />
//                     </div>
//                     <h3 style={{
//                       color: isDarkMode ? '#94A3B8' : '#64748B',
//                       fontSize: '18px',
//                       fontWeight: '600',
//                       margin: '0 0 8px 0'
//                     }}>
//                       No tasks yet
//                     </h3>
//                     <p style={{
//                       margin: '0 0 20px 0',
//                       fontSize: '14px',
//                       lineHeight: '1.5'
//                     }}>
//                       Start your productivity journey by creating your first task
//                     </p>
//                     <Link 
//                       to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
//                       style={{
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         padding: '12px 24px',
//                         borderRadius: '8px',
//                         textDecoration: 'none',
//                         fontSize: '14px',
//                         fontWeight: '600',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '8px'
//                       }}
//                     >
//                       <FaPlus size={14} />
//                       Create Task
//                     </Link>
//                   </div>
//                 )}
//               </div>
//             </div>

//            {/* Quick Actions */}
//             <div className="glass-card" style={{ padding: '24px' }}>
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '600',
//                 margin: '0 0 20px 0'
//               }}>
//                 Quick Actions
//               </h2>

//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '12px',
//                 marginBottom: '32px'
//               }}>
//                 {user?.role === "Admin" ? (
//                   <>
//                     <Link 
//                       to="/assign-tasks"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaPlus size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Assign New Task</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>Create and assign tasks to team members</div>
//                       </div>
//                     </Link>
                    
//                     <Link 
//                       to="/registered-users"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaUsers size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Manage Users</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage team members</div>
//                       </div>
//                     </Link>
//                   </>
//                 ) : (
//                   <>
//                     <Link 
//                       to="/view-tasks"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaTasks size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>My Tasks</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage your assigned tasks</div>
//                       </div>
//                     </Link>
                    
//                     <Link 
//                       to="/send-alerts"
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '12px',
//                         padding: '16px',
//                         borderRadius: '12px',
//                         background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                         color: 'white',
//                         textDecoration: 'none',
//                         transition: 'all 0.2s ease',
//                         fontWeight: '500'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'translateY(-2px)';
//                         e.target.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.3)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'translateY(0)';
//                         e.target.style.boxShadow = 'none';
//                       }}
//                     >
//                       <FaBell size={18} />
//                       <div>
//                         <div style={{ fontSize: '16px', fontWeight: '600' }}>Send Alert</div>
//                         <div style={{ fontSize: '14px', opacity: 0.8 }}>Notify team members about important updates</div>
//                       </div>
//                     </Link>
//                   </>
//                 )}

//                 {/* Common action for both roles */}
//                 <Link 
//                   to="/view-tasks"
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '12px',
//                     padding: '16px',
//                     borderRadius: '12px',
//                     background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
//                     border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     textDecoration: 'none',
//                     transition: 'all 0.2s ease',
//                     fontWeight: '500'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.target.style.transform = 'translateY(-2px)';
//                     e.target.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)';
//                     e.target.style.borderColor = isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.background = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)';
//                     e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)';
//                   }}
//                 >
//                   <FaChartLine size={18} />
//                   <div>
//                     <div style={{ fontSize: '16px', fontWeight: '600' }}>View Analytics</div>
//                     <div style={{ fontSize: '14px', opacity: 0.7 }}>Track your productivity metrics</div>
//                   </div>
//                 </Link>
//               </div>

//               {/* Productivity Tips */}
//               <div>
//                 <h3 style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   margin: '0 0 16px 0'
//                 }}>
//                   💡 Productivity Tip
//                 </h3>
//                 <div style={{
//                   padding: '16px',
//                   borderRadius: '12px',
//                   background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//                   border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//                   position: 'relative'
//                 }}>
//                   <div style={{
//                     position: 'absolute',
//                     top: '12px',
//                     right: '12px',
//                     width: '8px',
//                     height: '8px',
//                     borderRadius: '50%',
//                     background: '#10B981'
//                   }} />
//                   <p style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '14px',
//                     margin: '0 0 8px 0',
//                     fontWeight: '500',
//                     lineHeight: '1.5'
//                   }}>
//                     {stats.completedTasks === 0 
//                       ? "Start with the most important task first - it sets the tone for a productive day!"
//                       : stats.todayTasks > 0
//                       ? "Focus on today's priorities to maintain momentum and stay on track."
//                       : stats.overdueTasks > 0
//                       ? "Address overdue tasks first to clear your backlog and reduce stress."
//                       : "Great job staying organized! Consider planning tomorrow's tasks to stay ahead."}
//                   </p>
//                   <span style={{
//                     color: '#10B981',
//                     fontSize: '12px',
//                     fontWeight: '600'
//                   }}>
//                     Daily Productivity Boost
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Progress Overview */}
//           <div className="glass-card" style={{
//             padding: '24px',
//             marginBottom: '32px'
//           }}>
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//               marginBottom: '24px'
//             }}>
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '20px',
//                 fontWeight: '600',
//                 margin: 0
//               }}>
//                 Progress Overview
//               </h2>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '14px'
//               }}>
//                 <FaChartLine size={16} />
//                 <span>Performance Metrics</span>
//               </div>
//             </div>

//             <div style={{
//               display: 'grid',
//               gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//               gap: '20px'
//             }}>
//               {/* Completion Rate */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   position: 'relative'
//                 }}>
//                   <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
//                     <circle
//                       cx="30"
//                       cy="30"
//                       r="25"
//                       stroke={isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}
//                       strokeWidth="4"
//                       fill="transparent"
//                     />
//                     <circle
//                       cx="30"
//                       cy="30"
//                       r="25"
//                       stroke="#3B82F6"
//                       strokeWidth="4"
//                       fill="transparent"
//                       strokeDasharray={`${2 * Math.PI * 25}`}
//                       strokeDashoffset={`${2 * Math.PI * 25 * (1 - (stats.totalTasks > 0 ? stats.completedTasks / stats.totalTasks : 0))}`}
//                       strokeLinecap="round"
//                       style={{ transition: 'stroke-dashoffset 0.3s ease' }}
//                     />
//                   </svg>
//                   <div style={{
//                     position: 'absolute',
//                     top: '50%',
//                     left: '50%',
//                     transform: 'translate(-50%, -50%)',
//                     color: '#3B82F6',
//                     fontSize: '14px',
//                     fontWeight: '700'
//                   }}>
//                     {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%
//                   </div>
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Completion Rate
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.completedTasks} of {stats.totalTasks} tasks
//                 </div>
//               </div>

//               {/* Today's Focus */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   borderRadius: '50%',
//                   background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaCalendarAlt size={24} />
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Today's Focus
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.todayTasks} task{stats.todayTasks !== 1 ? 's' : ''} due today
//                 </div>
//               </div>

//               {/* Team Performance (Admin only) */}
//               {user?.role === "Admin" && (
//                 <div style={{
//                   padding: '20px',
//                   borderRadius: '12px',
//                   background: isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)',
//                   border: `1px solid ${isDarkMode ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)'}`,
//                   textAlign: 'center'
//                 }}>
//                   <div style={{
//                     width: '60px',
//                     height: '60px',
//                     margin: '0 auto 12px',
//                     borderRadius: '50%',
//                     background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     color: 'white'
//                   }}>
//                     <FaUsers size={24} />
//                   </div>
//                   <div style={{
//                     color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                     fontSize: '16px',
//                     fontWeight: '600',
//                     marginBottom: '4px'
//                   }}>
//                     Team Size
//                   </div>
//                   <div style={{
//                     color: isDarkMode ? '#94A3B8' : '#64748B',
//                     fontSize: '12px'
//                   }}>
//                     {stats.activeUsers} active member{stats.activeUsers !== 1 ? 's' : ''}
//                   </div>
//                 </div>
//               )}

//               {/* Efficiency Score */}
//               <div style={{
//                 padding: '20px',
//                 borderRadius: '12px',
//                 background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
//                 border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
//                 textAlign: 'center'
//               }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   margin: '0 auto 12px',
//                   borderRadius: '50%',
//                   background: 'linear-gradient(135deg, #10B981, #059669)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: 'white'
//                 }}>
//                   <FaArrowUp size={24} />
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                   fontSize: '16px',
//                   fontWeight: '600',
//                   marginBottom: '4px'
//                 }}>
//                   Efficiency
//                 </div>
//                 <div style={{
//                   color: isDarkMode ? '#94A3B8' : '#64748B',
//                   fontSize: '12px'
//                 }}>
//                   {stats.overdueTasks === 0 && stats.todayTasks <= 3 ? 'Excellent' : 
//                    stats.overdueTasks <= 2 ? 'Good' : 'Needs Focus'}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Welcome Message / Call to Action */}
//           <div className="glass-card" style={{
//             padding: '32px',
//             textAlign: 'center',
//             background: isDarkMode 
//               ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))' 
//               : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
//             border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
//             position: 'relative',
//             overflow: 'hidden'
//           }}>
//             <div style={{
//               position: 'absolute',
//               top: '-50%',
//               right: '-50%',
//               width: '200%',
//               height: '200%',
//               background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
//               pointerEvents: 'none'
//             }} />
            
//             <div style={{ position: 'relative', zIndex: 1 }}>
//               <div style={{
//                 fontSize: '4rem',
//                 marginBottom: '16px'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 ? '🎉' :
//                  stats.todayTasks === 0 && stats.overdueTasks === 0 ? '✨' :
//                  stats.completedTasks > 0 ? '🚀' : '💪'}
//               </div>
              
//               <h2 style={{
//                 color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                 fontSize: '24px',
//                 fontWeight: '700',
//                 margin: '0 0 12px 0'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
//                   ? "Outstanding! All tasks completed!"
//                   : stats.todayTasks === 0 && stats.overdueTasks === 0
//                   ? "You're all caught up!"
//                   : stats.completedTasks > 0
//                   ? "Great progress! Keep it up!"
//                   : "Ready to start your productive day?"}
//               </h2>
              
//               <p style={{
//                 color: isDarkMode ? '#94A3B8' : '#64748B',
//                 fontSize: '16px',
//                 margin: '0 0 24px 0',
//                 maxWidth: '500px',
//                 marginLeft: 'auto',
//                 marginRight: 'auto',
//                 lineHeight: '1.5'
//               }}>
//                 {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
//                   ? "Congratulations on completing all your tasks! Time to plan what's next."
//                   : stats.todayTasks === 0 && stats.overdueTasks === 0
//                   ? "No urgent tasks today. Perfect time to plan ahead or tackle some long-term goals."
//                   : stats.overdueTasks > 0
//                   ? `You have ${stats.overdueTasks} overdue task${stats.overdueTasks > 1 ? 's' : ''}. Let's get them sorted!`
//                   : "Your task dashboard is ready. Let's make today productive and achieve your goals!"}
//               </p>
              
//               <div style={{
//                 display: 'flex',
//                 gap: '12px',
//                 justifyContent: 'center',
//                 flexWrap: 'wrap'
//               }}>
//                 <Link 
//                   to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
//                   style={{
//                     background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
//                     color: 'white',
//                     padding: '16px 32px',
//                     borderRadius: '12px',
//                     textDecoration: 'none',
//                     fontSize: '16px',
//                     fontWeight: '600',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                     transition: 'all 0.2s ease',
//                     boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.target.style.transform = 'translateY(-2px)';
//                     e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.target.style.transform = 'translateY(0)';
//                     e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
//                   }}
//                 >
//                   {stats.totalTasks === 0 ? <FaPlus size={18} /> : <FaTasks size={18} />}
//                   {stats.totalTasks === 0 
//                     ? "Create First Task" 
//                     : user?.role === "Admin" 
//                     ? "Manage Tasks" 
//                     : "View My Tasks"}
//                 </Link>
                
//                 {stats.totalTasks > 0 && (
//                   <Link 
//                     to="/send-alerts"
//                     style={{
//                       background: 'transparent',
//                       border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)'}`,
//                       color: isDarkMode ? '#F1F5F9' : '#1E293B',
//                       padding: '14px 28px',
//                       borderRadius: '12px',
//                       textDecoration: 'none',
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: '8px',
//                       transition: 'all 0.2s ease'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.target.style.transform = 'translateY(-2px)';
//                       e.target.style.borderColor = '#3B82F6';
//                       e.target.style.color = '#3B82F6';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.target.style.transform = 'translateY(0)';
//                       e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)';
//                       e.target.style.color = isDarkMode ? '#F1F5F9' : '#1E293B';
//                     }}
//                   >
//                     <FaBell size={18} />
//                     Send Alert
//                   </Link>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default HomePage;























import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaUserCircle, 
  FaSignOutAlt, 
  FaTasks, 
  FaBell, 
  FaUsers, 
  FaChartLine,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaSun,
  FaMoon,
  FaCog,
  FaPlus,
  FaArrowUp,
  FaHome,
  FaChevronRight,
  FaBars,
  FaTimes,
  FaChartBar,
  FaInbox,
  FaClipboardList,
  FaEye
} from 'react-icons/fa';
import './Homepage.css'

const HomePage = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingAlerts: 0,
    activeUsers: 0,
    overdueTasks: 0,
    todayTasks: 0,
    inProgressTasks: 0,
    unreadAlerts: 0
  });
  const [user, setUser] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const profileMenuRef = useRef(null);
  const notificationMenuRef = useRef(null);

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { path: '/home', icon: FaHome, label: 'Dashboard', active: true },
    ];

    if (user?.role === "Admin") {
      return [
        ...baseItems,
        { path: '/assign-tasks', icon: FaPlus, label: 'Assign Tasks' },
        { path: '/view-tasks', icon: FaClipboardList, label: 'All Tasks' },
        { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
        { path: '/receive-alerts', icon: FaInbox, label: 'Receive Alerts' },
        { path: '/registered-users', icon: FaUsers, label: 'Manage Users' },
        
      ];
    } else {
      return [
        ...baseItems,
        { path: '/view-tasks', icon: FaTasks, label: 'My Tasks' },
        { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
        { path: '/receive-alerts', icon: FaInbox, label: 'My Alerts' },
        
      ];
    }
  };

  // Check authentication and load user data
  useEffect(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (!loggedInUser) {
        navigate("/login");
        return;
      }
      setUser(loggedInUser);

      // Load tasks and calculate stats
      const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const myTasks = loggedInUser.role === "Admin"
        ? allTasks
        : allTasks.filter((task) => task.assignedTo === loggedInUser.email);

      const totalTasks = myTasks.length;
      const completedTasks = myTasks.filter((task) => task.status === "Completed").length;
      const inProgressTasks = myTasks.filter((task) => task.status === "In Progress").length;
      const pendingAlerts = myTasks.filter((task) => task.status === "Pending").length;
      const overdueTasks = myTasks.filter((task) => {
        if (task.dueDate) {
          const dueDate = new Date(task.dueDate);
          return dueDate < new Date() && task.status !== "Completed";
        }
        return false;
      }).length;

      const today = new Date().toISOString().split('T')[0];
      const todayTasks = myTasks.filter((task) => {
        if (task.dueDate) {
          const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
          return taskDate === today;
        }
        return false;
      }).length;
      
      // Get active users count (for admin)
      const allUsers = JSON.parse(localStorage.getItem("users")) || [];
      const activeUsers = allUsers.length;

      // Get alerts for user - FIXED LOGIC
      const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
      let userAlerts = [];
      
      if (loggedInUser.role === "Admin") {
        // Admin sees all alerts
        userAlerts = allAlerts;
      } else {
        // Regular users see alerts sent to them, "All Users", or assigned to them
        userAlerts = allAlerts.filter(alert => {
          const recipientMatch = alert.recipient === loggedInUser.email || 
                                alert.recipient === loggedInUser.username ||
                                alert.recipient === "All Users";
          const assignedToMatch = alert.assignedTo === loggedInUser.email || 
                                 alert.assignedTo === loggedInUser.username;
          
          return recipientMatch || assignedToMatch;
        });
      }
      
      const unreadAlerts = userAlerts.filter(alert => !alert.isRead).length;
      const recentAlertsData = userAlerts
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 5);
      setRecentAlerts(recentAlertsData);

      // Get recent tasks (last 4)
      const sortedTasks = myTasks
        .sort((a, b) => new Date(b.createdAt || b.assignedDate || 0) - new Date(a.createdAt || a.assignedDate || 0))
        .slice(0, 4);

      setStats({ 
        totalTasks, 
        completedTasks, 
        pendingAlerts, 
        activeUsers, 
        overdueTasks, 
        todayTasks, 
        inProgressTasks,
        unreadAlerts 
      });
      setRecentTasks(sortedTasks);
    } catch (error) {
      console.error("Error loading user data:", error);
      localStorage.removeItem("loggedInUser");
      navigate("/login");
    }
  }, [navigate]);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  // Close menus on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
      if (notificationMenuRef.current && !notificationMenuRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    
    if (showProfileMenu || showNotifications) {
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }
  }, [showProfileMenu, showNotifications]);

  const handleLogout = () => {
    try {
      localStorage.removeItem("loggedInUser");
      document.body.classList.remove('dark-theme');
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Error during logout:", error);
      navigate("/login");
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
    setShowProfileMenu(false);
  };

  const formatTime = (date) => {
    try {
      return date.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } catch (error) {
      return new Date().toLocaleTimeString();
    }
  };

  const formatDate = (date) => {
    try {
      return date.toLocaleDateString([], { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (error) {
      return new Date().toLocaleDateString();
    }
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const getTaskPriorityColor = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getTaskStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'completed': return '#10B981';
      case 'in progress': return '#3B82F6';
      case 'pending': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  if (!user) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
        color: 'white',
        fontSize: '16px',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div className="spinner" style={{
            width: '32px',
            height: '32px',
            border: '3px solid rgba(255,255,255,0.1)',
            borderTop: '3px solid #3B82F6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          Loading Dashboard...
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: isDarkMode ? '#0F172A' : '#F8FAFC',
      fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      display: 'flex'
    }}>
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        .sidebar-content::-webkit-scrollbar {
          width: 6px;
        }
        
        .sidebar-content::-webkit-scrollbar-track {
          background: ${isDarkMode ? 'rgba(51, 65, 85, 0.1)' : 'rgba(226, 232, 240, 0.3)'};
          border-radius: 3px;
        }
        
        .sidebar-content::-webkit-scrollbar-thumb {
          background: ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.5)'};
          border-radius: 3px;
        }
        
        .sidebar-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          margin: 4px 12px;
          borderRadius: 8px;
          color: ${isDarkMode ? '#94A3B8' : '#64748B'};
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.2s ease;
          position: relative;
        }
        
        .sidebar-item:hover {
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
          color: ${isDarkMode ? '#E2E8F0' : '#1E293B'};
          transform: translateX(4px);
        }
        
        .sidebar-item.active {
          background: linear-gradient(135deg, #3B82F6, #1D4ED8);
          color: white;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        
        .stat-card {
          background: ${isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)'};
          backdrop-filter: blur(20px);
          border-radius: 16px;
          border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
          box-shadow: ${isDarkMode 
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
            : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
          transition: all 0.3s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: ${isDarkMode 
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.4)' 
            : '0 20px 25px -5px rgba(0, 0, 0, 0.15)'};
        }
        
        .glass-card {
          background: ${isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)'};
          backdrop-filter: blur(20px);
          border-radius: 16px;
          border: 1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'};
          box-shadow: ${isDarkMode 
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
            : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
          transition: all 0.3s ease;
        }
        
        .task-item {
          padding: 16px;
          border-radius: 12px;
          background: ${isDarkMode ? 'rgba(15, 23, 42, 0.4)' : 'rgba(248, 250, 252, 0.6)'};
          border: 1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'};
          margin-bottom: 12px;
          transition: all 0.2s ease;
        }
        
        .task-item:hover {
          transform: translateX(4px);
          border-color: ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)'};
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(59, 130, 246, 0.02)'};
        }
        
        .notification-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: ${isDarkMode ? '#1E293B' : '#FFFFFF'};
          border-radius: 12px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15);
          border: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
          width: 380px;
          max-height: 500px;
          z-index: 1000;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        
        .notification-header {
          padding: 16px;
          border-bottom: 1px solid ${isDarkMode ? '#334155' : '#E2E8F0'};
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .notification-body {
          overflow-y: auto;
          max-height: 400px;
        }
        
        .notification-item {
          padding: 12px 16px;
          border-bottom: 1px solid ${isDarkMode ? '#334155' : '#F1F5F9'};
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .notification-item:hover {
          background: ${isDarkMode ? '#334155' : '#F8FAFC'};
        }
        
        .notification-item.unread {
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
        }
        
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .notification-dropdown {
            width: 320px;
          }
        }
        
        @media (max-width: 640px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Sidebar Toggle */}
      <button 
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        style={{
          position: 'fixed',
          top: '20px',
          left: sidebarCollapsed ? '20px' : '280px',
          zIndex: 1001,
          background: isDarkMode ? '#1E293B' : '#FFFFFF',
          border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
          borderRadius: '8px',
          padding: '8px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: isDarkMode ? '#94A3B8' : '#64748B'
        }}
      >
        {sidebarCollapsed ? <FaBars size={16} /> : <FaTimes size={16} />}
      </button>

      {/* Sidebar */}
      <nav style={{
        width: sidebarCollapsed ? '0px' : '280px',
        background: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRight: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px',
          borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: '700'
            }}>T</div>
            <div>
              <div style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '18px',
                fontWeight: '700'
              }}>TaskFlow Pro</div>
              <div style={{
                color: isDarkMode ? '#64748B' : '#94A3B8',
                fontSize: '12px'
              }}>Enterprise Edition</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="sidebar-content" style={{
          flex: 1,
          overflowY: 'auto',
          paddingTop: '16px',
          paddingBottom: '16px'
        }}>
          <div style={{
            color: isDarkMode ? '#64748B' : '#94A3B8',
            fontSize: '11px',
            fontWeight: '600',
            textTransform: 'uppercase',
            padding: '0 24px 8px'
          }}>Main Menu</div>
          {getNavigationItems().map((item, index) => (
            <Link key={index} to={item.path} className={`sidebar-item ${item.active ? 'active' : ''}`}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
          
          {/* Mini Stats */}
          <div style={{
            color: isDarkMode ? '#64748B' : '#94A3B8',
            fontSize: '11px',
            fontWeight: '600',
            textTransform: 'uppercase',
            padding: '24px 24px 8px'
          }}>Quick Stats</div>
          
          <div style={{ padding: '0 16px' }}>
            <div style={{
              background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
              border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '12px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '12px'
                }}>Tasks Completed</span>
                <FaCheckCircle size={14} color="#3B82F6" />
              </div>
              <div style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '20px',
                fontWeight: '700'
              }}>{stats.completedTasks}</div>
            </div>
            
            <div style={{
              background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
              border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '12px'
                }}>Due Today</span>
                <FaClock size={14} color="#10B981" />
              </div>
              <div style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '20px',
                fontWeight: '700'
              }}>{stats.todayTasks}</div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div style={{
          padding: '16px',
          borderTop: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
        }}>
          <div 
            ref={profileMenuRef}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(248, 250, 252, 0.8)',
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              {(user?.name || user?.username || 'U')[0].toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '14px',
                fontWeight: '600',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {user?.name || user?.username || 'User'}
              </div>
              <div style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '12px'
              }}>
                {user?.role || 'User'}
              </div>
            </div>
            <FaChevronRight 
              size={12} 
              color={isDarkMode ? '#64748B' : '#94A3B8'}
              style={{
                transform: showProfileMenu ? 'rotate(90deg)' : 'rotate(0)',
                transition: 'transform 0.2s'
              }}
            />
            
            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                bottom: '100%',
                left: 0,
                right: 0,
                marginBottom: '8px',
                background: isDarkMode ? '#1E293B' : '#FFFFFF',
                borderRadius: '12px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
                border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                overflow: 'hidden'
              }}>
                <div style={{
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  color: isDarkMode ? '#F1F5F9' : '#334155',
                  borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  <FaUserCircle /> Profile Settings
                </div>
                <div 
                  onClick={toggleTheme}
                  style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    color: isDarkMode ? '#F1F5F9' : '#334155',
                    borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {isDarkMode ? <FaSun /> : <FaMoon />}
                  {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </div>
                <div style={{
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  color: isDarkMode ? '#F1F5F9' : '#334155',
                  borderBottom: `1px solid ${isDarkMode ? '#334155' : '#F1F5F9'}`,
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  <FaCog /> Preferences
                </div>
                <div 
                  onClick={handleLogout}
                  style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    color: '#EF4444',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  <FaSignOutAlt /> Sign Out
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{
        flex: 1,
        marginLeft: sidebarCollapsed ? '0px' : '280px',
        transition: 'margin-left 0.3s ease',
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
          : 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
        minHeight: '100vh'
      }}>
        {/* Top Header */}
        <header style={{
          background: isDarkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
          padding: '20px 32px',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h1 style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '28px',
                fontWeight: '700',
                margin: '0 0 4px 0'
              }}>
                {getGreeting()}, {user?.name || user?.username || 'User'}! 👋
              </h1>
              <p style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '16px',
                margin: 0
              }}>
                Ready to be productive today? Let's get things done.
              </p>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <FaClock size={16} />
                <span>{formatTime(currentTime)}</span>
                <span style={{ opacity: 0.5 }}>•</span>
                <span>{formatDate(currentTime).split(',')[0]}</span>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                {/* Notification Button */}
                <div 
                  ref={notificationMenuRef}
                  style={{ position: 'relative' }}
                >
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    style={{
                      background: 'none',
                      border: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
                      borderRadius: '8px',
                      padding: '8px',
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                  >
                    <FaBell size={16} />
                    {stats.unreadAlerts > 0 && (
                      <span style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        background: '#EF4444',
                        color: 'white',
                        borderRadius: '50%',
                        width: '18px',
                        height: '18px',
                        fontSize: '10px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {stats.unreadAlerts}
                      </span>
                    )}
                  </button>
                  
                  {/* Notification Dropdown */}
                  {showNotifications && (
                    <div className="notification-dropdown">
                      <div className="notification-header">
                        <div>
                          <h3 style={{
                            color: isDarkMode ? '#F1F5F9' : '#1E293B',
                            fontSize: '16px',
                            fontWeight: '600',
                            margin: 0
                          }}>Notifications</h3>
                          <p style={{
                            color: isDarkMode ? '#94A3B8' : '#64748B',
                            fontSize: '12px',
                            margin: '4px 0 0 0'
                          }}>
                            {stats.unreadAlerts} unread
                          </p>
                        </div>
                        <Link 
                          to="/receive-alerts"
                          style={{
                            color: '#3B82F6',
                            fontSize: '12px',
                            textDecoration: 'none',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          View All <FaEye size={12} />
                        </Link>
                      </div>
                      
                      <div className="notification-body">
                        {recentAlerts.length > 0 ? (
                          recentAlerts.map((alert, index) => (
                            <div 
                              key={index}
                              className={`notification-item ${alert.isRead ? '' : 'unread'}`}
                              onClick={() => navigate('/receive-alerts')}
                            >
                              <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px'
                              }}>
                                <div style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '8px',
                                  background: alert.isRead 
                                    ? (isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.1)')
                                    : 'linear-gradient(135deg, #F59E0B, #D97706)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: alert.isRead ? (isDarkMode ? '#94A3B8' : '#64748B') : 'white',
                                  flexShrink: 0
                                }}>
                                  <FaBell size={14} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    marginBottom: '4px'
                                  }}>
                                    <span style={{
                                      color: isDarkMode ? '#F1F5F9' : '#1E293B',
                                      fontSize: '13px',
                                      fontWeight: '600'
                                    }}>
                                      {alert.sender || alert.senderName || 'System'}
                                    </span>
                                    {!alert.isRead && (
                                      <span style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        background: '#F59E0B'
                                      }} />
                                    )}
                                  </div>
                                  <p style={{
                                    color: isDarkMode ? '#94A3B8' : '#64748B',
                                    fontSize: '12px',
                                    margin: '0 0 4px 0',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}>
                                    {alert.message}
                                  </p>
                                  <span style={{
                                    color: isDarkMode ? '#64748B' : '#94A3B8',
                                    fontSize: '11px'
                                  }}>
                                    {alert.timestamp}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div style={{
                            padding: '40px 20px',
                            textAlign: 'center',
                            color: isDarkMode ? '#64748B' : '#94A3B8'
                          }}>
                            <FaBell size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
                            <p style={{ margin: 0, fontSize: '14px' }}>No notifications yet</p>
                          </div>
                        )}
                      </div>
                      
                      {recentAlerts.length > 0 && (
                        <div style={{
                          padding: '12px 16px',
                          borderTop: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                          textAlign: 'center'
                        }}>
                          <Link 
                            to="/receive-alerts"
                            style={{
                              color: '#3B82F6',
                              fontSize: '13px',
                              textDecoration: 'none',
                              fontWeight: '600'
                            }}
                          >
                            View All Notifications
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Logout Button */}
                <button 
                  onClick={handleLogout}
                  style={{
                    background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <FaSignOutAlt size={14} />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div style={{ padding: '32px' }}>
          {/* Stats Grid */}
          <div className="stats-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '32px'
          }}>
            {/* Total Tasks */}
            <div className="stat-card" style={{ padding: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div>
                  <h3 style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '14px',
                    fontWeight: '600',
                    margin: '0 0 4px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Total Tasks
                  </h3>
                  <p style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '32px',
                    fontWeight: '700',
                    margin: 0,
                    lineHeight: 1
                  }}>
                    {stats.totalTasks}
                  </p>
                </div>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaTasks size={24} />
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#10B981',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <FaArrowUp size={12} />
                <span>{stats.totalTasks > 0 ? `${((stats.completedTasks / stats.totalTasks) * 100).toFixed(0)}% completed` : '0% completed'}</span>
              </div>
            </div>

            {/* Completed Tasks */}
            <div className="stat-card" style={{ padding: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div>
                  <h3 style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '14px',
                    fontWeight: '600',
                    margin: '0 0 4px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Completed
                  </h3>
                  <p style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '32px',
                    fontWeight: '700',
                    margin: 0,
                    lineHeight: 1
                  }}>
                    {stats.completedTasks}
                  </p>
                </div>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaCheckCircle size={24} />
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#10B981',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <FaArrowUp size={12} />
                <span>Excellent progress!</span>
              </div>
            </div>

            {/* In Progress Tasks */}
            <div className="stat-card" style={{ padding: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div>
                  <h3 style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '14px',
                    fontWeight: '600',
                    margin: '0 0 4px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    In Progress
                  </h3>
                  <p style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '32px',
                    fontWeight: '700',
                    margin: 0,
                    lineHeight: 1
                  }}>
                    {stats.inProgressTasks}
                  </p>
                </div>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaClock size={24} />
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#8B5CF6',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <span>Keep the momentum!</span>
              </div>
            </div>

            {/* Due Today */}
            <div className="stat-card" style={{ padding: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div>
                  <h3 style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '14px',
                    fontWeight: '600',
                    margin: '0 0 4px 0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Due Today
                  </h3>
                  <p style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '32px',
                    fontWeight: '700',
                    margin: 0,
                    lineHeight: 1
                  }}>
                    {stats.todayTasks}
                  </p>
                </div>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaCalendarAlt size={24} />
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#F59E0B',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                <span>{stats.todayTasks > 0 ? 'Focus priorities' : 'All caught up!'}</span>
              </div>
            </div>

            {/* Overdue Tasks */}
            {stats.overdueTasks > 0 && (
              <div className="stat-card" style={{ padding: '24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <div>
                    <h3 style={{
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      fontSize: '14px',
                      fontWeight: '600',
                      margin: '0 0 4px 0',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Overdue
                    </h3>
                    <p style={{
                      color: isDarkMode ? '#F1F5F9' : '#1E293B',
                      fontSize: '32px',
                      fontWeight: '700',
                      margin: 0,
                      lineHeight: 1
                    }}>
                      {stats.overdueTasks}
                    </p>
                  </div>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <FaExclamationTriangle size={24} />
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#EF4444',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  <span>Needs attention</span>
                </div>
              </div>
            )}

            {/* Admin Only - Active Users */}
            {user?.role === "Admin" && (
              <div className="stat-card" style={{ padding: '24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <div>
                    <h3 style={{
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      fontSize: '14px',
                      fontWeight: '600',
                      margin: '0 0 4px 0',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      Active Users
                    </h3>
                    <p style={{
                      color: isDarkMode ? '#F1F5F9' : '#1E293B',
                      fontSize: '32px',
                      fontWeight: '700',
                      margin: 0,
                      lineHeight: 1
                    }}>
                      {stats.activeUsers}
                    </p>
                  </div>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <FaUsers size={24} />
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#06B6D4',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  <span>Team members</span>
                </div>
              </div>
            )}
          </div>

          {/* Recent Tasks Section */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '24px',
            marginBottom: '32px'
          }}>
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px'
              }}>
                <h2 style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '20px',
                  fontWeight: '600',
                  margin: 0
                }}>
                  Recent Tasks
                </h2>
                <Link 
                  to="/view-tasks"
                  style={{
                    color: '#3B82F6',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  View All <FaChevronRight size={12} />
                </Link>
              </div>

              <div style={{ minHeight: '300px' }}>
                {recentTasks.length > 0 ? (
                  recentTasks.map((task, index) => (
                    <div key={index} className="task-item">
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        marginBottom: '12px'
                      }}>
                        <h4 style={{
                          color: isDarkMode ? '#F1F5F9' : '#1E293B',
                          fontSize: '16px',
                          fontWeight: '600',
                          margin: 0,
                          flex: 1,
                          lineHeight: '1.4'
                        }}>
                          {task.title || task.taskTitle || 'Untitled Task'}
                        </h4>
                        <span style={{
                          background: getTaskStatusColor(task.status),
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '12px',
                          fontWeight: '600',
                          marginLeft: '16px',
                          whiteSpace: 'nowrap'
                        }}>
                          {task.status || 'Pending'}
                        </span>
                      </div>

                      <p style={{
                        color: isDarkMode ? '#94A3B8' : '#64748B',
                        fontSize: '14px',
                        margin: '0 0 12px 0',
                        lineHeight: '1.5'
                      }}>
                        {task.description?.length > 120 
                          ? task.description.substring(0, 120) + '...' 
                          : task.description || 'No description available'}
                      </p>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '12px'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '16px'
                        }}>
                          {task.priority && (
                            <span style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              color: getTaskPriorityColor(task.priority),
                              fontWeight: '500'
                            }}>
                              <div style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                background: getTaskPriorityColor(task.priority)
                              }} />
                              {task.priority} Priority
                            </span>
                          )}
                          {task.dueDate && (
                            <span style={{
                              color: isDarkMode ? '#94A3B8' : '#64748B',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}>
                              <FaCalendarAlt size={10} />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        {task.assignedTo && user?.role === "Admin" && (
                          <span style={{
                            color: isDarkMode ? '#94A3B8' : '#64748B',
                            background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '11px'
                          }}>
                            @{task.assignedTo.split('@')[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '300px',
                    color: isDarkMode ? '#64748B' : '#94A3B8',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px'
                    }}>
                      <FaTasks size={32} style={{ color: '#3B82F6' }} />
                    </div>
                    <h3 style={{
                      color: isDarkMode ? '#94A3B8' : '#64748B',
                      fontSize: '18px',
                      fontWeight: '600',
                      margin: '0 0 8px 0'
                    }}>
                      No tasks yet
                    </h3>
                    <p style={{
                      margin: '0 0 20px 0',
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}>
                      Start your productivity journey by creating your first task
                    </p>
                    <Link 
                      to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
                      style={{
                        background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <FaPlus size={14} />
                      Create Task
                    </Link>
                  </div>
                  )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <h2 style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '20px',
                fontWeight: '600',
                margin: '0 0 20px 0'
              }}>
                Quick Actions
              </h2>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: '32px'
              }}>
                {user?.role === "Admin" ? (
                  <>
                    <Link 
                      to="/assign-tasks"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <FaPlus size={18} />
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '600' }}>Assign New Task</div>
                        <div style={{ fontSize: '14px', opacity: 0.8 }}>Create and assign tasks to team members</div>
                      </div>
                    </Link>
                    
                    <Link 
                      to="/registered-users"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <FaUsers size={18} />
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '600' }}>Manage Users</div>
                        <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage team members</div>
                      </div>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/view-tasks"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <FaTasks size={18} />
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '600' }}>My Tasks</div>
                        <div style={{ fontSize: '14px', opacity: 0.8 }}>View and manage your assigned tasks</div>
                      </div>
                    </Link>
                    
                    <Link 
                      to="/send-alerts"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                        color: 'white',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <FaBell size={18} />
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '600' }}>Send Alert</div>
                        <div style={{ fontSize: '14px', opacity: 0.8 }}>Notify team members about important updates</div>
                      </div>
                    </Link>
                  </>
                )}

                {/* Common action for both roles */}
                <Link 
                  to="/view-tasks"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    borderRadius: '12px',
                    background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)',
                    border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)';
                    e.target.style.borderColor = isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.background = isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(241, 245, 249, 0.8)';
                    e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)';
                  }}
                >
                  <FaChartLine size={18} />
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '600' }}>View Analytics</div>
                    <div style={{ fontSize: '14px', opacity: 0.7 }}>Track your productivity metrics</div>
                  </div>
                </Link>
              </div>

              {/* Productivity Tips */}
              <div>
                <h3 style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '16px',
                  fontWeight: '600',
                  margin: '0 0 16px 0'
                }}>
                  💡 Productivity Tip
                </h3>
                <div style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                  border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10B981'
                  }} />
                  <p style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '14px',
                    margin: '0 0 8px 0',
                    fontWeight: '500',
                    lineHeight: '1.5'
                  }}>
                    {stats.completedTasks === 0 
                      ? "Start with the most important task first - it sets the tone for a productive day!"
                      : stats.todayTasks > 0
                      ? "Focus on today's priorities to maintain momentum and stay on track."
                      : stats.overdueTasks > 0
                      ? "Address overdue tasks first to clear your backlog and reduce stress."
                      : "Great job staying organized! Consider planning tomorrow's tasks to stay ahead."}
                  </p>
                  <span style={{
                    color: '#10B981',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    Daily Productivity Boost
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="glass-card" style={{
            padding: '24px',
            marginBottom: '32px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px'
            }}>
              <h2 style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '20px',
                fontWeight: '600',
                margin: 0
              }}>
                Progress Overview
              </h2>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '14px'
              }}>
                <FaChartLine size={16} />
                <span>Performance Metrics</span>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px'
            }}>
              {/* Completion Rate */}
              <div style={{
                padding: '20px',
                borderRadius: '12px',
                background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
                textAlign: 'center'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 12px',
                  position: 'relative'
                }}>
                  <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke={isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}
                      strokeWidth="4"
                      fill="transparent"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="25"
                      stroke="#3B82F6"
                      strokeWidth="4"
                      fill="transparent"
                      strokeDasharray={`${2 * Math.PI * 25}`}
                      strokeDashoffset={`${2 * Math.PI * 25 * (1 - (stats.totalTasks > 0 ? stats.completedTasks / stats.totalTasks : 0))}`}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                    />
                  </svg>
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: '#3B82F6',
                    fontSize: '14px',
                    fontWeight: '700'
                  }}>
                    {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%
                  </div>
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  Completion Rate
                </div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '12px'
                }}>
                  {stats.completedTasks} of {stats.totalTasks} tasks
                </div>
              </div>

              {/* Today's Focus */}
              <div style={{
                padding: '20px',
                borderRadius: '12px',
                background: isDarkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)',
                border: `1px solid ${isDarkMode ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)'}`,
                textAlign: 'center'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 12px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaCalendarAlt size={24} />
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  Today's Focus
                </div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '12px'
                }}>
                  {stats.todayTasks} task{stats.todayTasks !== 1 ? 's' : ''} due today
                </div>
              </div>

              {/* Team Performance (Admin only) */}
              {user?.role === "Admin" && (
                <div style={{
                  padding: '20px',
                  borderRadius: '12px',
                  background: isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)',
                  border: `1px solid ${isDarkMode ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)'}`,
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    margin: '0 auto 12px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <FaUsers size={24} />
                  </div>
                  <div style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '16px',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    Team Size
                  </div>
                  <div style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '12px'
                  }}>
                    {stats.activeUsers} active member{stats.activeUsers !== 1 ? 's' : ''}
                  </div>
                </div>
              )}

              {/* Efficiency Score */}
              <div style={{
                padding: '20px',
                borderRadius: '12px',
                background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
                textAlign: 'center'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 12px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <FaArrowUp size={24} />
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  Efficiency
                </div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '12px'
                }}>
                  {stats.overdueTasks === 0 && stats.todayTasks <= 3 ? 'Excellent' : 
                   stats.overdueTasks <= 2 ? 'Good' : 'Needs Focus'}
                </div>
              </div>
            </div>
          </div>

          {/* Welcome Message / Call to Action */}
          <div className="glass-card" style={{
            padding: '32px',
            textAlign: 'center',
            background: isDarkMode 
              ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))' 
              : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
            border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-50%',
              width: '200%',
              height: '200%',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                fontSize: '4rem',
                marginBottom: '16px'
              }}>
                {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 ? '🎉' :
                 stats.todayTasks === 0 && stats.overdueTasks === 0 ? '✨' :
                 stats.completedTasks > 0 ? '🚀' : '💪'}
              </div>
              
              <h2 style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '24px',
                fontWeight: '700',
                margin: '0 0 12px 0'
              }}>
                {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
                  ? "Outstanding! All tasks completed!"
                  : stats.todayTasks === 0 && stats.overdueTasks === 0
                  ? "You're all caught up!"
                  : stats.completedTasks > 0
                  ? "Great progress! Keep it up!"
                  : "Ready to start your productive day?"}
              </h2>
              
              <p style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '16px',
                margin: '0 0 24px 0',
                maxWidth: '500px',
                marginLeft: 'auto',
                marginRight: 'auto',
                lineHeight: '1.5'
              }}>
                {stats.completedTasks === stats.totalTasks && stats.totalTasks > 0 
                  ? "Congratulations on completing all your tasks! Time to plan what's next."
                  : stats.todayTasks === 0 && stats.overdueTasks === 0
                  ? "No urgent tasks today. Perfect time to plan ahead or tackle some long-term goals."
                  : stats.overdueTasks > 0
                  ? `You have ${stats.overdueTasks} overdue task${stats.overdueTasks > 1 ? 's' : ''}. Let's get them sorted!`
                  : "Your task dashboard is ready. Let's make today productive and achieve your goals!"}
              </p>
              
              <div style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <Link 
                  to={user?.role === "Admin" ? "/assign-tasks" : "/view-tasks"}
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                    color: 'white',
                    padding: '16px 32px',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
                  }}
                >
                  {stats.totalTasks === 0 ? <FaPlus size={18} /> : <FaTasks size={18} />}
                  {stats.totalTasks === 0 
                    ? "Create First Task" 
                    : user?.role === "Admin" 
                    ? "Manage Tasks" 
                    : "View My Tasks"}
                </Link>
                
                {stats.totalTasks > 0 && (
                  <Link 
                    to="/send-alerts"
                    style={{
                      background: 'transparent',
                      border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)'}`,
                      color: isDarkMode ? '#F1F5F9' : '#1E293B',
                      padding: '14px 28px',
                      borderRadius: '12px',
                      textDecoration: 'none',
                      fontSize: '16px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.borderColor = '#3B82F6';
                      e.target.style.color = '#3B82F6';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)';
                      e.target.style.color = isDarkMode ? '#F1F5F9' : '#1E293B';
                    }}
                  >
                    <FaBell size={18} />
                    Send Alert
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;