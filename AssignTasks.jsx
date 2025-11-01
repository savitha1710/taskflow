// import React, { useState } from "react";

// const AssignTasks = () => {
//   const [users, setUsers] = useState(["User1", "User2", "User3"]);
//   const [selectedUser, setSelectedUser] = useState("");
//   const [task, setTask] = useState("");
//   const [assignedTasks, setAssignedTasks] = useState([]);

//   const handleAssignTask = () => {
//     if (!selectedUser || !task) {
//       alert("Please select a user and enter a task.");
//       return;
//     }

//     const newTask = { user: selectedUser, task };
//     setAssignedTasks([...assignedTasks, newTask]);
//     setTask(""); // Clear input
//   };

//   return (
//     <div className="assign-tasks-container">
//       <h2>Assign Tasks</h2>
//       <label>Select User:</label>
//       <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
//         <option value="">-- Select --</option>
//         {users.map((user, index) => (
//           <option key={index} value={user}>{user}</option>
//         ))}
//       </select>

//       <label>Task Description:</label>
//       <input
//         type="text"
//         placeholder="Enter task..."
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={handleAssignTask}>Assign Task</button>

//       <h3>Assigned Tasks:</h3>
//       <ul>
//         {assignedTasks.map((item, index) => (
//           <li key={index}>{item.user} - {item.task}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default AssignTasks;













//////////////







// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AssignTasks = () => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("loggedInUser"));
//   const [users, setUsers] = useState([]);
//   const [assignedTo, setAssignedTo] = useState("");
//   const [task, setTask] = useState("");
//   const [deadline, setDeadline] = useState("");

//   useEffect(() => {
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     }

//     // Fetch only users (not Admins) from localStorage
//     const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//     const normalUsers = allUsers.filter(u => u.role === "User");
//     setUsers(normalUsers);
//   }, [navigate]);

//   const handleAssign = () => {
//     const deadlineDate = new Date(deadline);
//     const today = new Date();
//     today.setDate(today.getDate() + 1);

//     if (!assignedTo || !task || !deadline) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     if (deadlineDate < today) {
//       alert("Deadline must be at least one day ahead.");
//       return;
//     }

//     const newTask = {
//       id: Date.now(), // Unique ID
//       name: task,
//       deadline,
//       assignedTo, // user's email
//       assignedBy: user.username,
//       done: false,
//     };

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     allTasks.push(newTask);
//     localStorage.setItem("tasks", JSON.stringify(allTasks));

//     alert("Task assigned successfully.");
//     setAssignedTo("");
//     setTask("");
//     setDeadline("");
//   };

//   return (
//     <div className="assign-task-container" style={containerStyle}>
//       <h2>Assign Task</h2>

//       <div style={fieldStyle}>
//         <label>User:</label>
//         <select
//           value={assignedTo}
//           onChange={(e) => setAssignedTo(e.target.value)}
//           style={inputStyle}
//         >
//           <option value="">Select User</option>
//           {users.map((u, index) => (
//             <option key={index} value={u.email}>
//               {u.username} ({u.email})
//             </option>
//           ))}
//         </select>
//       </div>

//       <div style={fieldStyle}>
//         <label>Task:</label>
//         <input
//           type="text"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           placeholder="Enter task"
//           style={inputStyle}
//         />
//       </div>

//       <div style={fieldStyle}>
//         <label>Deadline:</label>
//         <input
//           type="date"
//           value={deadline}
//           onChange={(e) => setDeadline(e.target.value)}
//           style={inputStyle}
//         />
//       </div>

//       <button onClick={handleAssign} style={buttonStyle}>Assign Task</button>
//     </div>
//   );
// };

// export default AssignTasks;

// // 🧾 Inline CSS Styles
// const containerStyle = {
//   width: "400px",
//   margin: "40px auto",
//   padding: "20px",
//   border: "1px solid #ccc",
//   borderRadius: "10px",
//   background: "#f9f9f9",
//   boxShadow: "0 0 10px rgba(0,0,0,0.1)",
// };

// const fieldStyle = {
//   marginBottom: "15px",
//   display: "flex",
//   flexDirection: "column",
// };

// const inputStyle = {
//   padding: "8px",
//   fontSize: "16px",
//   border: "1px solid #ccc",
//   borderRadius: "4px",
// };

// const buttonStyle = {
//   backgroundColor: "#007bff",
//   color: "white",
//   padding: "10px 20px",
//   border: "none",
//   borderRadius: "5px",
//   cursor: "pointer",
//   fontSize: "16px",
// };












//////////////////////////111111111111111111









// // AssignTasks Component
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AssignTasks = () => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("loggedInUser"));
//   const [users, setUsers] = useState([]);
//   const [assignedTo, setAssignedTo] = useState("");
//   const [task, setTask] = useState("");
//   const [deadline, setDeadline] = useState("");

//   useEffect(() => {
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     }

//     // Fetch only users (not Admins) from localStorage
//     const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//     const normalUsers = allUsers.filter(u => u.role === "User");
//     setUsers(normalUsers);
//   }, [navigate]);

//   const handleAssign = () => {
//     const deadlineDate = new Date(deadline);
//     const today = new Date();
//     today.setDate(today.getDate() + 1);

//     if (!assignedTo || !task || !deadline) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     if (deadlineDate < today) {
//       alert("Deadline must be at least one day ahead.");
//       return;
//     }

//     const newTask = {
//       id: Date.now(), // Unique ID
//       title: task,
//       deadline,
//       assignedTo, // user's email
//       assignedBy: user.username,
//       status: "Pending",
//     };

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     allTasks.push(newTask);
//     localStorage.setItem("tasks", JSON.stringify(allTasks));

//     alert("Task assigned successfully.");
//     setAssignedTo("");
//     setTask("");
//     setDeadline("");
//   };

//   return (
//     <div>
//       <style>{`
//         body {
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           min-height: 100vh;
//           margin: 0;
//           font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//         }
//         .assign-task-container {
//           max-width: 500px;
//           margin: 3rem auto;
//           padding: 2.5rem;
//           background: rgba(255, 255, 255, 0.95);
//           border-radius: 20px;
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//         }
//         h2 {
//           text-align: center;
//           color: #333;
//           font-size: 2rem;
//           margin-bottom: 2rem;
//           font-weight: 600;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//         }
//         .field {
//           margin-bottom: 20px;
//           display: flex;
//           flex-direction: column;
//         }
//         label {
//           margin-bottom: 8px;
//           font-weight: 600;
//           color: #555;
//           font-size: 1rem;
//         }
//         input, select {
//           padding: 12px 16px;
//           font-size: 16px;
//           border: 2px solid #e1e5e9;
//           border-radius: 12px;
//           background: white;
//           transition: all 0.3s ease;
//           font-family: inherit;
//         }
//         input:focus, select:focus {
//           outline: none;
//           border-color: #667eea;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//           transform: translateY(-1px);
//         }
//         select {
//           cursor: pointer;
//         }
//         .assign-button {
//           width: 100%;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           color: white;
//           padding: 15px 20px;
//           border: none;
//           border-radius: 12px;
//           cursor: pointer;
//           font-size: 16px;
//           font-weight: 600;
//           margin-top: 10px;
//           transition: all 0.3s ease;
//           box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
//         }
//         .assign-button:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 12px 30px rgba(102, 126, 234, 0.4);
//         }
//         .assign-button:active {
//           transform: translateY(0);
//         }
//         input[type="date"] {
//           cursor: pointer;
//         }
//         input::placeholder {
//           color: #aaa;
//         }
//       `}</style>

//       <div className="assign-task-container">
//         <h2>Assign Task</h2>

//         <div className="field">
//           <label>User:</label>
//           <select
//             value={assignedTo}
//             onChange={(e) => setAssignedTo(e.target.value)}
//           >
//             <option value="">Select User</option>
//             {users.map((u, index) => (
//               <option key={index} value={u.email}>
//                 {u.username} ({u.email})
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="field">
//           <label>Task:</label>
//           <input
//             type="text"
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             placeholder="Enter task description"
//           />
//         </div>

//         <div className="field">
//           <label>Deadline:</label>
//           <input
//             type="date"
//             value={deadline}
//             onChange={(e) => setDeadline(e.target.value)}
//           />
//         </div>

//         <button onClick={handleAssign} className="assign-button">
//           Assign Task
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AssignTasks;






//////////////////////2222222222222222222















// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AssignTasks = () => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("loggedInUser"));
//   const [users, setUsers] = useState([]);
//   const [assignedTo, setAssignedTo] = useState("");
//   const [task, setTask] = useState("");
//   const [deadline, setDeadline] = useState("");

//   useEffect(() => {
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     }

//     // Fetch only users (not Admins) from localStorage
//     const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//     const normalUsers = allUsers.filter(u => u.role === "User");
//     setUsers(normalUsers);
//   }, [navigate]);

//   const handleAssign = () => {
//     const deadlineDate = new Date(deadline);
//     const today = new Date();
//     today.setDate(today.getDate() + 1);

//     if (!assignedTo || !task || !deadline) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     if (deadlineDate < today) {
//       alert("Deadline must be at least one day ahead.");
//       return;
//     }

//     const newTask = {
//       id: Date.now(), // Unique ID
//       title: task,
//       deadline,
//       assignedTo, // user's email
//       assignedBy: user.username,
//       status: "Pending",
//     };

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     allTasks.push(newTask);
//     localStorage.setItem("tasks", JSON.stringify(allTasks));

//     alert("Task assigned successfully.");
//     setAssignedTo("");
//     setTask("");
//     setDeadline("");
//   };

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
//         <h2 className="form-title">Assign Task</h2>

//         <div className="field">
//           <label>User:</label>
//           <select
//             value={assignedTo}
//             onChange={(e) => setAssignedTo(e.target.value)}
//           >
//             <option value="">Select User</option>
//             {users.map((u, index) => (
//               <option key={index} value={u.email}>
//                 {u.username} ({u.email})
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="field">
//           <label>Task:</label>
//           <input
//             type="text"
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             placeholder="Enter task description"
//           />
//         </div>

//         <div className="field">
//           <label>Deadline:</label>
//           <input
//             type="date"
//             value={deadline}
//             onChange={(e) => setDeadline(e.target.value)}
//           />
//         </div>

//         <button onClick={handleAssign} className="primary-btn">
//           Assign Task
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AssignTasks;












///////////////////////222233333333333333









// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AssignTasks = () => {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("loggedInUser"));
//   const [users, setUsers] = useState([]);
//   const [assignedTo, setAssignedTo] = useState("");
//   const [task, setTask] = useState("");
//   const [deadline, setDeadline] = useState("");

//   useEffect(() => {
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     }

//     // Fetch only users (not Admins) from localStorage
//     const allUsers = JSON.parse(localStorage.getItem("users")) || [];
//     const normalUsers = allUsers.filter(u => u.role === "User");
//     setUsers(normalUsers);
//   }, [navigate]);

//   const handleAssign = () => {
//     const deadlineDate = new Date(deadline);
//     const today = new Date();
//     today.setDate(today.getDate() + 1);

//     if (!assignedTo || !task || !deadline) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     if (deadlineDate < today) {
//       alert("Deadline must be at least one day ahead.");
//       return;
//     }

//     const newTask = {
//       id: Date.now(), // Unique ID
//       title: task,
//       deadline,
//       assignedTo, // user's email
//       assignedBy: user.username,
//       status: "Pending",
//     };

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     allTasks.push(newTask);
//     localStorage.setItem("tasks", JSON.stringify(allTasks));

//     alert("Task assigned successfully.");
//     setAssignedTo("");
//     setTask("");
//     setDeadline("");
//   };

//   const handleBackToHome = () => {
//     navigate("/home");
//   };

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
//         <h2 className="task-form-title">Assign Task</h2>

//         <div className="task-field">
//           <label>User:</label>
//           <select
//             value={assignedTo}
//             onChange={(e) => setAssignedTo(e.target.value)}
//           >
//             <option value="">Select User</option>
//             {users.map((u, index) => (
//               <option key={index} value={u.email}>
//                 {u.username} ({u.email})
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="task-field">
//           <label>Task:</label>
//           <input
//             type="text"
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             placeholder="Enter task description"
//           />
//         </div>

//         <div className="task-field">
//           <label>Deadline:</label>
//           <input
//             type="date"
//             value={deadline}
//             onChange={(e) => setDeadline(e.target.value)}
//           />
//         </div>

//         <button onClick={handleAssign} className="task-primary-btn">
//           Assign Task
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AssignTasks;




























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
  FaUserPlus,
  FaClipboardCheck
} from 'react-icons/fa';

const AssignTasks = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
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

  // Navigation items
  const getNavigationItems = () => {
    return [
      { path: '/home', icon: FaHome, label: 'Dashboard', active: false },
      { path: '/assign-tasks', icon: FaPlus, label: 'Assign Tasks', active: true },
      { path: '/view-tasks', icon: FaClipboardList, label: 'All Tasks' },
      { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
      { path: '/receive-alerts', icon: FaInbox, label: 'Receive Alerts' },
      { path: '/registered-users', icon: FaUsers, label: 'Manage Users' },
      { path: '/analytics', icon: FaChartBar, label: 'Analytics' },
    ];
  };

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser || loggedInUser.role !== "Admin") {
      navigate("/login");
      return;
    }
    setUser(loggedInUser);

    // Load stats
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const completedTasks = allTasks.filter((task) => task.status === "Completed").length;
    const today = new Date().toISOString().split('T')[0];
    const todayTasks = allTasks.filter((task) => {
      if (task.dueDate || task.deadline) {
        const taskDate = new Date(task.dueDate || task.deadline).toISOString().split('T')[0];
        return taskDate === today;
      }
      return false;
    }).length;
    
    setStats({ completedTasks, todayTasks });

    // Fetch only users (not Admins) from localStorage
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const normalUsers = allUsers.filter(u => u.role === "User");
    setUsers(normalUsers);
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

  const handleAssign = () => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!assignedTo || !task || !deadline) {
      alert("Please fill in all required fields.");
      return;
    }

    if (deadlineDate < today) {
      alert("Deadline cannot be in the past.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      description: description,
      deadline,
      dueDate: deadline,
      assignedTo,
      assignedBy: user.username || user.email,
      status: "Pending",
      priority: priority,
      createdAt: new Date().toISOString(),
    };

    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    allTasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(allTasks));

    alert("Task assigned successfully!");
    setAssignedTo("");
    setTask("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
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

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)'};
          border-radius: 50%;
          animation: float 20s infinite ease-in-out;
          pointer-events: none;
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
              {(user?.name || user?.username || 'A')[0].toUpperCase()}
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
                {user?.name || user?.username || 'Admin'}
              </div>
              <div style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '12px'
              }}>
                {user?.role || 'Admin'}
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
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0
        }}>
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 20}s`,
                animationDuration: `${20 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        {/* Header */}
        <header style={{
          background: isDarkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          // borderBottom: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`,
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
                <FaUserPlus /> Assign Task
              </h1>
              <p style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '16px',
                margin: 0
              }}>
                Delegate tasks to your team members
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
        <div style={{ padding: '32px', maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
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
            {/* User Selection */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '8px'
              }}>
                Assign To *
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                  background: isDarkMode ? '#1E293B' : '#FFFFFF',
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  outline: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.9s ease',
                   zIndex: 2 
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#3B82F6';
                  e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0';
                  e.target.style.boxShadow = 'none';
                }}
                
                
              >
                <option value="">Select a user</option>
  {users.length > 0 ? (
    users.map((u, index) => (
      <option key={index} value={u.username || u.email}>
        {u.name || u.username || u.email}
      </option>
    ))
  ) : (
    <option disabled>No users found</option>
  )}
                </select>
            </div>

            {/* Priority and Deadline Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
              marginBottom: '24px'
            }}>
              {/* Priority */}
              <div>
                <label style={{
                  display: 'block',
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '8px'
                }}>
                  Priority *
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                    background: isDarkMode ? '#1E293B' : '#FFFFFF',
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    outline: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                      zIndex:-1,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3B82F6';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = isDarkMode ? '#334155' : '#E2E8F0';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>
              </div>

              {/* Deadline */}
              <div>
                <label style={{
                  display: 'block',
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '8px'
                }}>
                  Deadline *
                </label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: `1px solid ${isDarkMode ? '#334155' : '#E2E8F0'}`,
                    background: isDarkMode ? '#1E293B' : '#FFFFFF',
                    color: isDarkMode ? '#F1F5F9' : '#1E293B',
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    outline: 'none',
                    cursor: 'pointer',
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
            </div>

            {/* Priority Info Badge */}
            <div style={{
              padding: '12px 16px',
              borderRadius: '8px',
              background: priority === 'High' 
                ? (isDarkMode ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)')
                : priority === 'Medium'
                ? (isDarkMode ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.05)')
                : (isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)'),
              border: `1px solid ${
                priority === 'High' 
                  ? (isDarkMode ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)')
                  : priority === 'Medium'
                  ? (isDarkMode ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.1)')
                  : (isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.1)')
              }`,
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: priority === 'High' ? '#EF4444' : priority === 'Medium' ? '#F59E0B' : '#10B981'
              }} />
              <span style={{
                color: isDarkMode ? '#F1F5F9' : '#1E293B',
                fontSize: '13px',
                fontWeight: '500'
              }}>
                {priority === 'High' 
                  ? 'High priority tasks require immediate attention' 
                  : priority === 'Medium'
                  ? 'Medium priority tasks should be completed soon'
                  : 'Low priority tasks can be scheduled flexibly'}
              </span>
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end',
              paddingTop: '24px',
              borderTop: `1px solid ${isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.6)'}`
            }}>
              <button
                onClick={() => {
                  setAssignedTo("");
                  setTask("");
                  setDescription("");
                  setDeadline("");
                  setPriority("Medium");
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
                Clear Form
              </button>
              <button
                onClick={handleAssign}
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
                <FaClipboardCheck size={14} />
                Assign Task
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div style={{
            marginTop: '24px',
            background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
            border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.1)'}`,
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            gap: '16px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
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
                Best Practices for Task Assignment
              </h3>
              <ul style={{
                color: isDarkMode ? '#94A3B8' : '#64748B',
                fontSize: '14px',
                margin: 0,
                paddingLeft: '20px',
                lineHeight: '1.6'
              }}>
                <li>Be specific and clear with task titles</li>
                <li>Provide detailed descriptions to avoid confusion</li>
                <li>Set realistic deadlines based on task complexity</li>
                <li>Use priority levels to help team members organize their work</li>
                <li>Follow up on high-priority tasks regularly</li>
              </ul>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{
            marginTop: '24px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            <div style={{
              background: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <FaUsers size={20} />
              </div>
              <div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '13px',
                  marginBottom: '4px'
                }}>
                  Available Users
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>
                  {users.length}
                </div>
              </div>
            </div>

            <div style={{
              background: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #10B981, #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <FaClipboardList size={20} />
              </div>
              <div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '13px',
                  marginBottom: '4px'
                }}>
                  Total Tasks
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>
                  {(JSON.parse(localStorage.getItem("tasks")) || []).length}
                </div>
              </div>
            </div>

            <div style={{
              background: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <FaClock size={20} />
              </div>
              <div>
                <div style={{
                  color: isDarkMode ? '#94A3B8' : '#64748B',
                  fontSize: '13px',
                  marginBottom: '4px'
                }}>
                  Due Today
                </div>
                <div style={{
                  color: isDarkMode ? '#F1F5F9' : '#1E293B',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>
                  {stats.todayTasks}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssignTasks;










