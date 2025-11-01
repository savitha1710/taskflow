

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser || loggedInUser.role !== "User") {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }
//   }, [navigate]);

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     const newAlert = {
//       user: user.username,
//       message,
//       timestamp: new Date().toLocaleString(),
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent!");
//     setMessage("");
//   };

//   if (!user) return null;

//   return (
//     <div>
//       <h2>Send Alert</h2>
//       <textarea
//         rows="4"
//         cols="50"
//         placeholder="Enter alert message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />
//       <br />
//       <button onClick={handleSendAlert}>Send Alert</button>
//     </div>
//   );
// };

// export default SendAlerts;








////////////////////////











// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }
//   }, [navigate]);

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     const newAlert = {
//       sender: user.email,
//       role: user.role,
//       message,
//       timestamp: new Date().toLocaleString(),
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent!");
//     setMessage("");
//   };

//   if (!user) return null;

//   return (
//     <div>
//       <h2>Send Alert</h2>
//       <textarea
//         rows="4"
//         cols="50"
//         placeholder="Enter alert message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />
//       <br />
//       <button onClick={handleSendAlert}>Send Alert</button>
//     </div>
//   );
// };

// export default SendAlerts;









///////////////////











// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }
//   }, [navigate]);

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     const newAlert = {
//       sender: user.email,
//       role: user.role,
//       message,
//       timestamp: new Date().toLocaleString(),
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent!");
//     setMessage("");
//   };

//   const styles = {
//     authContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
//       padding: '20px'
//     },
//     formContainer: {
//       background: 'rgba(255, 255, 255, 0.1)',
//       backdropFilter: 'blur(25px)',
//       WebkitBackdropFilter: 'blur(25px)',
//       padding: '40px',
//       borderRadius: '24px',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//       boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
//       width: '100%',
//       maxWidth: '500px',
//       position: 'relative',
//       overflow: 'hidden'
//     },
//     title: {
//       textAlign: 'center',
//       marginBottom: '30px',
//       color: 'white',
//       fontSize: '28px',
//       fontWeight: '700',
//       textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
//     },
//     textarea: {
//       width: '100%',
//       padding: '16px 20px',
//       border: '1px solid rgba(255, 255, 255, 0.3)',
//       borderRadius: '12px',
//       fontSize: '16px',
//       background: 'rgba(255, 255, 255, 0.1)',
//       backdropFilter: 'blur(20px)',
//       WebkitBackdropFilter: 'blur(20px)',
//       color: 'white',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       resize: 'vertical',
//       boxSizing: 'border-box',
//       minHeight: '120px'
//     },
//     sendBtn: {
//       padding: '16px',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       color: 'white',
//       border: 'none',
//       borderRadius: '12px',
//       fontSize: '16px',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       marginTop: '20px',
//       width: '100%',
//       boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
//     }
//   };

//   if (!user) return null;

//   return (
//     <div style={styles.authContainer}>
//       <div style={styles.formContainer}>
//         <h2 style={styles.title}>Send Alert</h2>
//         <textarea
//           placeholder="Enter alert message"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           style={styles.textarea}
//           onFocus={(e) => {
//             e.target.style.borderColor = 'rgba(255, 255, 255, 0.6)';
//             e.target.style.background = 'rgba(255, 255, 255, 0.15)';
//             e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
//           }}
//           onBlur={(e) => {
//             e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
//             e.target.style.background = 'rgba(255, 255, 255, 0.1)';
//             e.target.style.boxShadow = 'none';
//           }}
//         />
//         <button
//           onClick={handleSendAlert}
//           style={styles.sendBtn}
//           onMouseEnter={(e) => {
//             e.target.style.transform = 'translateY(-2px)';
//             e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
//           }}
//           onMouseLeave={(e) => {
//             e.target.style.transform = 'translateY(0)';
//             e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
//           }}
//         >
//           Send Alert
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SendAlerts;







/////////////222222222222222222








// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }
//   }, [navigate]);

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     const newAlert = {
//       sender: user.email,
//       role: user.role,
//       message,
//       timestamp: new Date().toLocaleString(),
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent!");
//     setMessage("");
//   };

//   if (!user) return null;

//   return (
//     <div className="auth-container">
//       <div className="floating-particles">
//         {[...Array(20)].map((_, i) => (
//           <div 
//             key={i}
//             className="particle"
//             style={{
//               left: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 20}s`,
//               animationDuration: `${20 + Math.random() * 10}s`
//             }}
//           />
//         ))}
//       </div>

//       <div className="form-container">
//         <h2 className="form-title">Send Alert</h2>
//         <div className="field">
//           <textarea
//             placeholder="Enter alert message"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//           />
//         </div>
//         <button onClick={handleSendAlert} className="primary-btn">
//           Send Alert
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SendAlerts;










///////////////////333333333333333333












// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }
//   }, [navigate]);

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Message cannot be empty.");
//       return;
//     }

//     const newAlert = {
//       sender: user.email,
//       role: user.role,
//       message,
//       timestamp: new Date().toLocaleString(),
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent!");
//     setMessage("");
//   };

//   const handleBackToHome = () => {
//     navigate("/home");
//   };

//   if (!user) return null;

//   return (
//     <div className="task-container">
//       <button onClick={handleBackToHome} className="back-home-btn">
//         Back to Home
//       </button>

//       <div className="floating-particles">
//         {[...Array(20)].map((_, i) => (
//           <div 
//             key={i}
//             className="particle"
//             style={{
//               left: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 20}s`,
//               animationDuration: `${20 + Math.random() * 10}s`
//             }}
//           />
//         ))}
//       </div>

//       <div className="task-form-container">
//         <h2 className="task-form-title">Send Alert</h2>
//         <div className="task-field">
//           <label>Alert Message:</label>
//           <textarea
//             placeholder="Enter alert message"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//           />
//         </div>
//         <button onClick={handleSendAlert} className="task-primary-btn">
//           Send Alert
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SendAlerts;









// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import './SendAlerts.css';

// const SendAlerts = () => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);
//   const [users, setUsers] = useState([]);
//   const [selectedUsers, setSelectedUsers] = useState([]);
//   const [sendToAll, setSendToAll] = useState(false);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//     } else {
//       setUser(loggedInUser);
//     }

//     // Load all users for selection
//     const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//     const otherUsers = allUsers.filter(u => u.email !== loggedInUser?.email);
//     setUsers(otherUsers);
//   }, [navigate]);

//   const handleUserSelection = (userEmail) => {
//     setSelectedUsers(prev => {
//       if (prev.includes(userEmail)) {
//         return prev.filter(email => email !== userEmail);
//       } else {
//         return [...prev, userEmail];
//       }
//     });
//   };

//   const handleSendAlert = () => {
//     if (!message.trim()) {
//       alert("Please enter a message.");
//       return;
//     }

//     if (!sendToAll && selectedUsers.length === 0) {
//       alert("Please select at least one user or choose 'Send to All'.");
//       return;
//     }

//     const newAlert = {
//       id: Date.now(),
//       sender: user.email,
//       senderRole: user.role,
//       message,
//       timestamp: new Date().toLocaleString(),
//       recipients: sendToAll ? "all" : selectedUsers,
//       sendToAll: sendToAll
//     };

//     const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     existingAlerts.push(newAlert);
//     localStorage.setItem("alerts", JSON.stringify(existingAlerts));

//     alert("Alert sent successfully!");
//     setMessage("");
//     setSelectedUsers([]);
//     setSendToAll(false);
//   };

//   if (!user) return null;

//   return (
//     <div className="send-alerts-container">
//       <div className="header">
//         <button onClick={() => navigate("/home")} className="back-btn">
//           ← Back to Home
//         </button>
//         <h1>Send Alert</h1>
//       </div>

//       <div className="form-card">
//         {/* Message Input */}
//         <div className="form-group">
//           <label>Alert Message</label>
//           <textarea
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder="Enter your alert message..."
//             rows="4"
//           />
//         </div>

//         {/* Send to All Option */}
//         <div className="form-group">
//           <label className="checkbox-label">
//             <input
//               type="checkbox"
//               checked={sendToAll}
//               onChange={(e) => setSendToAll(e.target.checked)}
//             />
//             Send to All Users
//           </label>
//         </div>

//         {/* User Selection */}
//         {!sendToAll && (
//           <div className="form-group">
//             <label>Select Recipients</label>
//             <div className="users-container">
//               {users.length === 0 ? (
//                 <p className="no-users">No other users available</p>
//               ) : (
//                 users.map((u) => (
//                   <label key={u.email} className="user-item">
//                     <input
//                       type="checkbox"
//                       checked={selectedUsers.includes(u.email)}
//                       onChange={() => handleUserSelection(u.email)}
//                     />
//                     <div className="user-details">
//                       <span className="user-name">{u.name || u.email}</span>
//                       <span className="user-role">({u.role})</span>
//                     </div>
//                   </label>
//                 ))
//               )}
//             </div>
//             {selectedUsers.length > 0 && (
//               <p className="selected-count">{selectedUsers.length} user(s) selected</p>
//             )}
//           </div>
//         )}

//         {/* Send Button */}
//         <button onClick={handleSendAlert} className="send-btn">
//           Send Alert
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SendAlerts;



















import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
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
  FaSun,
  FaMoon,
  FaCog,
  FaPlus,
  FaHome,
  FaChevronRight,
  FaBars,
  FaTimes,
  FaChartBar,
  FaInbox,
  FaClipboardList,
  FaPaperPlane
} from 'react-icons/fa';

const SendAlerts = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [sendToAll, setSendToAll] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  const [stats, setStats] = useState({
    completedTasks: 0,
    todayTasks: 0
  });
  const profileMenuRef = useRef(null);

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { path: '/home', icon: FaHome, label: 'Dashboard', active: false },
    ];

    if (user?.role === "Admin") {
      return [
        ...baseItems,
        { path: '/assign-tasks', icon: FaPlus, label: 'Assign Tasks' },
        { path: '/view-tasks', icon: FaClipboardList, label: 'All Tasks' },
        { path: '/send-alerts', icon: FaBell, label: 'Send Alerts', active: true },
        { path: '/receive-alerts', icon: FaInbox, label: 'Receive Alerts' },
        { path: '/registered-users', icon: FaUsers, label: 'Manage Users' },
        { path: '/analytics', icon: FaChartBar, label: 'Analytics' },
      ];
    } else {
      return [
        ...baseItems,
        { path: '/view-tasks', icon: FaTasks, label: 'My Tasks' },
        { path: '/send-alerts', icon: FaBell, label: 'Send Alerts', active: true },
        { path: '/receive-alerts', icon: FaInbox, label: 'My Alerts' },
        { path: '/calendar', icon: FaCalendarAlt, label: 'Calendar' },
      ];
    }
  };

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
    } else {
      setUser(loggedInUser);
      
      // Load stats
      const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const myTasks = loggedInUser.role === "Admin"
        ? allTasks
        : allTasks.filter((task) => task.assignedTo === loggedInUser.email);
      
      const completedTasks = myTasks.filter((task) => task.status === "Completed").length;
      const today = new Date().toISOString().split('T')[0];
      const todayTasks = myTasks.filter((task) => {
        if (task.dueDate) {
          const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
          return taskDate === today;
        }
        return false;
      }).length;
      
      setStats({ completedTasks, todayTasks });
    }

    // Load all users for selection
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const otherUsers = allUsers.filter(u => u.email !== loggedInUser?.email);
    setUsers(otherUsers);
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handler = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    
    if (showProfileMenu) {
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }
  }, [showProfileMenu]);

  const handleUserSelection = (userEmail) => {
    setSelectedUsers(prev => {
      if (prev.includes(userEmail)) {
        return prev.filter(email => email !== userEmail);
      } else {
        return [...prev, userEmail];
      }
    });
  };

  const handleSendAlert = () => {
    if (!message.trim()) {
      alert("Please enter a message.");
      return;
    }

    if (!sendToAll && selectedUsers.length === 0) {
      alert("Please select at least one user or choose 'Send to All'.");
      return;
    }

    const newAlert = {
      id: Date.now(),
      sender: user.email,
      senderRole: user.role,
      message,
      timestamp: new Date().toLocaleString(),
      recipients: sendToAll ? "all" : selectedUsers,
      sendToAll: sendToAll
    };

    const existingAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    existingAlerts.push(newAlert);
    localStorage.setItem("alerts", JSON.stringify(existingAlerts));

    alert("Alert sent successfully!");
    setMessage("");
    setSelectedUsers([]);
    setSendToAll(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    document.body.classList.remove('dark-theme');
    setUser(null);
    navigate("/login");
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
    setShowProfileMenu(false);
  };

  if (!user) return null;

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
          border-radius: 8px;
          color: ${isDarkMode ? '#94A3B8' : '#64748B'};
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.2s ease;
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
        {/* Header */}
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
                margin: '0 0 4px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <FaPaperPlane /> Send Alert
              </h1>
              <p style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '16px',
                margin: 0
              }}>
                Notify your team members about important updates
              </p>
            </div>
            
            <Link 
              to="/home"
              style={{
                background: 'transparent',
                border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)'}`,
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                padding: '10px 20px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <FaHome size={14} />
              Back to Dashboard
            </Link>
          </div>
        </header>

        {/* Content */}
        <div style={{ padding: '32px', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            background: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
            padding: '32px',
            boxShadow: isDarkMode 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
              : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            {/* Message Input */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '8px'
              }}>
                Alert Message *
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter your alert message..."
                rows="5"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                  background: isDarkMode ? '#1E293B' : '#FFFFFF',
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  outline: 'none',
                  transition: 'all 0.2s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#3B82F6';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Send to All Option */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                padding: '16px',
                borderRadius: '12px',
                background: sendToAll 
                  ? (isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)')
                  : (isDarkMode ? 'rgba(51, 65, 85, 0.2)' : 'rgba(248, 250, 252, 0.8)'),
                border: `2px solid ${sendToAll ? '#3B82F6' : (isDarkMode ? '#334155' : '#E2E8F0')}`,
                transition: 'all 0.2s ease'
              }}>
                <input
                  type="checkbox"
                  checked={sendToAll}
                  onChange={(e) => setSendToAll(e.target.checked)}
                  style={{
                    width: '20px',
                    height: '20px',
                    cursor: 'pointer',
                    accentColor: '#3B82F6'
                  }}
                />
                <div>
                  <div style={{
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '16px',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    Send to All Users
                  </div>
                  <div style={{
                    color: isDarkMode ? '#94A3B8' : '#64748B',
                    fontSize: '13px'
                  }}>
                    This alert will be sent to all registered users
                  </div>
                </div>
              </label>
            </div>

            {/* User Selection */}
            {!sendToAll && (
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '12px'
                }}>
                  Select Recipients *
                </label>
                <div style={{
                  maxHeight: '300px',
                  overflowY: 'auto',
                  border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                  borderRadius: '8px',
                  padding: '8px'
                }}>
                  {users.length === 0 ? (
                    <div style={{
                      padding: '32px',
                      textAlign: 'center',
                      color: isDarkMode ? '#64748B' : '#94A3B8'
                    }}>
                      <FaUsers size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
                      <p style={{ margin: 0, fontSize: '14px' }}>No other users available</p>
                    </div>
                  ) : (
                    users.map((u) => (
                      <label key={u.email} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        background: selectedUsers.includes(u.email)
                          ? (isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)')
                          : 'transparent'
                      }}>
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(u.email)}
                          onChange={() => handleUserSelection(u.email)}
                          style={{
                            width: '18px',
                            height: '18px',
                            cursor: 'pointer',
                            accentColor: '#3B82F6'
                          }}
                        />
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: '14px',
                          fontWeight: '600'
                        }}>
                          {(u.name || u.email)[0].toUpperCase()}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            color: isDarkMode ? '#F1F5F9' : '#1E293B',
                            fontSize: '14px',
                            fontWeight: '600',
                            marginBottom: '2px'
                          }}>
                            {u.name || u.email}
                          </div>
                          <div style={{
                            color: isDarkMode ? '#94A3B8' : '#64748B',
                            fontSize: '12px'
                          }}>
                            {u.role} • {u.email}
                          </div>
                        </div>
                      </label>
                    ))
                  )}
                </div>
                {selectedUsers.length > 0 && (
                  <div style={{
                    marginTop: '12px',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                    border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
                    color: '#3B82F6',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <FaCheckCircle size={16} />
                    {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
                  </div>
                )}
              </div>
            )}

            {/* Send Button */}
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end',
              paddingTop: '24px',
              borderTop: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`
            }}>
              <button
                onClick={() => {
                  setMessage("");
                  setSelectedUsers([]);
                  setSendToAll(false);
                }}
                style={{
                  background: 'transparent',
                  border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.4)'}`,
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
              >
                Clear
              </button>
              <button
                onClick={handleSendAlert}
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                  border: 'none',
                  color: 'white',
                  padding: '12px 32px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
                }}
              >
                <FaPaperPlane size={14} />
                Send Alert
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div style={{
            marginTop: '24px',
            background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
            border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)'}`,
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            gap: '16px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #10B981, #059669)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              flexShrink: 0
            }}>
              💡
            </div>
            <div>
              <h3 style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '16px',
                fontWeight: '600',
                margin: '0 0 8px 0'
              }}>
                Tips for Effective Alerts
              </h3>
              <ul style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '14px',
                margin: 0,
                paddingLeft: '20px',
                lineHeight: '1.6'
              }}>
                <li>Keep messages clear and concise</li>
                <li>Include actionable information when needed</li>
                <li>Use "Send to All" for urgent company-wide announcements</li>
                <li>Select specific users for targeted communications</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SendAlerts;