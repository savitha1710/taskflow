// import React, { useEffect, useState } from "react";

// const ViewTasks = () => {
//   const [tasks, setTasks] = useState([]);
//   const [userEmail, setUserEmail] = useState("");

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (loggedInUser) {
//       setUserEmail(loggedInUser.email);
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//       // Filter tasks for the logged-in user
//       const userTasks = allTasks.filter(task => task.assignedTo === loggedInUser.email);
//       setTasks(userTasks);
//     }
//   }, []);

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map(task =>
//       task.id === taskId ? { ...task, done: !task.done } : task
//     );
//     setTasks(updatedTasks);

//     // Update in localStorage
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const updatedAllTasks = allTasks.map(task =>
//       task.id === taskId && task.assignedTo === userEmail
//         ? { ...task, done: !task.done }
//         : task
//     );
//     localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
//   };

//   return (
//     <div className="view-tasks-container">
//       <h2>Your Tasks</h2>
//       {tasks.length === 0 ? (
//         <p>No tasks assigned to you yet.</p>
//       ) : (
//         <ul>
//           {tasks.map(task => (
//             <li key={task.id} className={task.done ? "completed" : ""}>
//               <strong>{task.name}</strong> <br />
//               Deadline: {task.deadline}
//               <br />
//               <button onClick={() => markAsDone(task.id)}>
//                 {task.done ? "Undo" : "Mark as Done"}
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default ViewTasks;











//////////////////////////////////////////

// import React, { useEffect, useState } from "react";

// const ViewTasks = () => {
//   const [tasks, setTasks] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//     if (loggedInUser) {
//       setUser(loggedInUser);
//       if (loggedInUser.role === "admin") {
//         // Admin can see all tasks
//         setTasks(allTasks);
//       } else {
//         // User sees only their tasks
//         const userTasks = allTasks.filter(task => task.assignedTo === loggedInUser.email);
//         setTasks(userTasks);
//       }
//     }
//   }, []);

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map(task =>
//       task.id === taskId ? { ...task, done: !task.done } : task
//     );
//     setTasks(updatedTasks);

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const updatedAllTasks = allTasks.map(task =>
//       task.id === taskId ? { ...task, done: !task.done } : task
//     );
//     localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
//   };

//   const deleteTask = (taskId) => {
//     const updatedTasks = tasks.filter(task => task.id !== taskId);
//     setTasks(updatedTasks);

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const updatedAllTasks = allTasks.filter(task => task.id !== taskId);
//     localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
//   };

//   return (
//     <div className="view-tasks-container">
//       <h2>{user?.role === "admin" ? "All Tasks (Admin View)" : "Your Tasks"}</h2>
//       {tasks.length === 0 ? (
//         <p>No tasks {user?.role === "admin" ? "available." : "assigned to you yet."}</p>
//       ) : (
//         <ul>
//           {tasks.map(task => (
//             <li key={task.id} className={task.done ? "completed" : ""}>
//               <strong>{task.name}</strong> <br />
//               Assigned to: {task.assignedTo} <br />
//               Deadline: {task.deadline} <br />
//               <button onClick={() => markAsDone(task.id)}>
//                 {task.done ? "Undo" : "Mark as Done"}
//               </button>
//               {user?.role === "admin" && (
//                 <button onClick={() => deleteTask(task.id)} style={{ marginLeft: "10px", color: "red" }}>
//                   Delete
//                 </button>
//               )}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default ViewTasks;













/////////////////////////////


// import React, { useEffect, useState } from "react";

// const ViewTasks = () => {
//   const [tasks, setTasks] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//     if (loggedInUser) {
//       setUser(loggedInUser);

//       if (loggedInUser.role === "admin") {
//         // Admin sees all tasks
//         setTasks(allTasks);
//       } else {
//         // User sees only their tasks
//         const userTasks = allTasks.filter(task => task.assignedTo === loggedInUser.email);
//         setTasks(userTasks);
//       }
//     }
//   }, []);

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map(task =>
//       task.id === taskId ? { ...task, done: !task.done } : task
//     );
//     setTasks(updatedTasks);

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const updatedAllTasks = allTasks.map(task =>
//       task.id === taskId ? { ...task, done: !task.done } : task
//     );
//     localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
//   };

//   const deleteTask = (taskId) => {
//     const updatedTasks = tasks.filter(task => task.id !== taskId);
//     setTasks(updatedTasks);

//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const updatedAllTasks = allTasks.filter(task => task.id !== taskId);
//     localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
//   };

//   return (
//     <div className="view-tasks-container">
//       <h2>{user?.role === "admin" ? "All Tasks (Admin View)" : "Your Assigned Tasks"}</h2>

//       {tasks.length === 0 ? (
//         <p>No tasks {user?.role === "admin" ? "available." : "assigned to you yet."}</p>
//       ) : (
//         <ul>
//           {tasks.map(task => (
//             <li key={task.id} className={task.done ? "completed" : ""}>
//               <strong>{task.name}</strong> <br />
//               Deadline: {task.deadline} <br />
//               {user?.role === "admin" ? (
//                 <>Assigned To: {task.assignedTo} <br /></>
//               ) : (
//                 <>Assigned By: {task.createdBy} <br /></>
//               )}
//               Status: <b>{task.done ? "Completed" : "Pending"}</b> <br />

//               <button onClick={() => markAsDone(task.id)}>
//                 {task.done ? "Undo" : "Mark as Done"}
//               </button>

//               {user?.role === "admin" && (
//                 <button
//                   onClick={() => deleteTask(task.id)}
//                   style={{ marginLeft: "10px", color: "red" }}
//                 >
//                   Delete
//                 </button>
//               )}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default ViewTasks;











////////////////////////////////







// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { 
//   FaCheckCircle,
//   FaUndo,
//   FaTrash,
//   FaClock,
//   FaUser,
//   FaCalendarAlt,
//   FaTasks,
//   FaExclamationTriangle,
//   FaHome
// } from 'react-icons/fa';

// const ViewTasks = () => {
//   const navigate = useNavigate();
//   const [tasks, setTasks] = useState([]);
//   const [user, setUser] = useState(null);
//   const [isDarkMode, setIsDarkMode] = useState(() => {
//     const savedTheme = localStorage.getItem("darkMode");
//     return savedTheme ? JSON.parse(savedTheme) : false;
//   });
//   const [stats, setStats] = useState({
//     totalTasks: 0,
//     completedTasks: 0,
//     pendingTasks: 0
//   });

//   useEffect(() => {
//     try {
//       const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//       if (!loggedInUser) {
//         navigate("/login");
//         return;
//       }
      
//       setUser(loggedInUser);
//       loadTasks(loggedInUser);
//     } catch (error) {
//       console.error("Error loading user data:", error);
//       navigate("/login");
//     }
//   }, [navigate]);

//   const loadTasks = (currentUser) => {
//     try {
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//       let userTasks;

//       if (currentUser.role === "Admin") {
//         userTasks = allTasks;
//       } else {
//         userTasks = allTasks.filter(task => task.assignedTo === currentUser.email);
//       }

//       setTasks(userTasks);
      
//       // Calculate stats
//       const totalTasks = userTasks.length;
//       const completedTasks = userTasks.filter(task => task.status === "Completed").length;
//       const pendingTasks = userTasks.filter(task => task.status === "Pending").length;
      
//       setStats({ totalTasks, completedTasks, pendingTasks });
//     } catch (error) {
//       console.error("Error loading tasks:", error);
//       setTasks([]);
//     }
//   };

//   const markAsDone = (taskId) => {
//     try {
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//       const updatedTasks = allTasks.map(task =>
//         task.id === taskId ? { ...task, status: "Completed" } : task
//       );
//       localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      
//       // Reload tasks to update the display
//       loadTasks(user);
//     } catch (error) {
//       console.error("Error updating task:", error);
//     }
//   };

//   const undoTask = (taskId) => {
//     try {
//       const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//       const updatedTasks = allTasks.map(task =>
//         task.id === taskId ? { ...task, status: "Pending" } : task
//       );
//       localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      
//       // Reload tasks to update the display
//       loadTasks(user);
//     } catch (error) {
//       console.error("Error updating task:", error);
//     }
//   };

//   const deleteTask = (taskId) => {
//     if (window.confirm("Are you sure you want to delete this task?")) {
//       try {
//         const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//         const updatedTasks = allTasks.filter(task => task.id !== taskId);
//         localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        
//         // Reload tasks to update the display
//         loadTasks(user);
//       } catch (error) {
//         console.error("Error deleting task:", error);
//       }
//     }
//   };

//   const getPriorityColor = (deadline) => {
//     const today = new Date();
//     const taskDeadline = new Date(deadline);
//     const diffTime = taskDeadline - today;
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
//     if (diffDays < 0) return "#dc3545"; // Overdue - red
//     if (diffDays <= 3) return "#fd7e14"; // Due soon - orange
//     if (diffDays <= 7) return "#ffc107"; // Due this week - yellow
//     return "#28a745"; // Future - green
//   };

//   const getPriorityLabel = (deadline) => {
//     const today = new Date();
//     const taskDeadline = new Date(deadline);
//     const diffTime = taskDeadline - today;
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
//     if (diffDays < 0) return "Overdue";
//     if (diffDays === 0) return "Due Today";
//     if (diffDays === 1) return "Due Tomorrow";
//     if (diffDays <= 7) return `Due in ${diffDays} days`;
//     return "Upcoming";
//   };

//   if (!user) {
//     return (
//       <div className="loading-container" style={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: '100vh',
//         fontSize: '18px'
//       }}>
//         <div className="loading-spinner">Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className={`view-tasks-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`} style={{
//       minHeight: '100vh',
//       background: isDarkMode 
//         ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
//         : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//       padding: '20px'
//     }}>
//       <style jsx>{`
//         .glass-card {
//           background: ${isDarkMode 
//             ? 'rgba(255, 255, 255, 0.1)' 
//             : 'rgba(255, 255, 255, 0.2)'};
//           backdrop-filter: blur(10px);
//           border-radius: 20px;
//           border: 1px solid ${isDarkMode 
//             ? 'rgba(255, 255, 255, 0.2)' 
//             : 'rgba(255, 255, 255, 0.3)'};
//           box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
//         }
        
//         .task-card {
//           background: ${isDarkMode 
//             ? 'rgba(255, 255, 255, 0.05)' 
//             : 'rgba(255, 255, 255, 0.8)'};
//           border-radius: 15px;
//           padding: 20px;
//           margin: 15px 0;
//           border: 1px solid ${isDarkMode 
//             ? 'rgba(255, 255, 255, 0.1)' 
//             : 'rgba(255, 255, 255, 0.5)'};
//           backdrop-filter: blur(10px);
//           transition: all 0.3s ease;
//         }
        
//         .task-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
//         }
        
//         .task-card.completed {
//           opacity: 0.7;
//           background: ${isDarkMode 
//             ? 'rgba(76, 175, 80, 0.1)' 
//             : 'rgba(76, 175, 80, 0.1)'};
//         }
        
//         .task-button {
//           padding: 8px 16px;
//           border: none;
//           border-radius: 8px;
//           cursor: pointer;
//           margin: 5px 5px 0 0;
//           transition: all 0.3s ease;
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-weight: 500;
//         }
        
//         .task-button:hover {
//           transform: translateY(-1px);
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
//         }
        
//         .complete-btn {
//           background: linear-gradient(45deg, #4CAF50, #45a049);
//           color: white;
//         }
        
//         .undo-btn {
//           background: linear-gradient(45deg, #f093fb, #f5576c);
//           color: white;
//         }
        
//         .delete-btn {
//           background: linear-gradient(45deg, #ff4757, #ff3838);
//           color: white;
//         }
        
//         .priority-badge {
//           padding: 4px 12px;
//           border-radius: 20px;
//           color: white;
//           font-size: 0.8rem;
//           font-weight: 600;
//           display: inline-block;
//           margin-left: 10px;
//         }
        
//         .home-button {
//           background: linear-gradient(45deg, #667eea, #764ba2);
//           color: white;
//           border: none;
//           padding: 12px 20px;
//           border-radius: 10px;
//           cursor: pointer;
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-weight: 600;
//           text-decoration: none;
//           transition: all 0.3s ease;
//           margin-bottom: 20px;
//         }
        
//         .home-button:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
//         }
//       `}</style>

//       <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//         {/* Header */}
//         <div className="page-header" style={{ marginBottom: '30px' }}>
//           <button 
//             onClick={() => navigate('/')} 
//             className="home-button"
//           >
//             <FaHome /> Back to Home
//           </button>
          
//           <div className="glass-card" style={{ padding: '30px', textAlign: 'center' }}>
//             <h1 style={{
//               color: isDarkMode ? '#ffffff' : '#ffffff',
//               fontSize: '2.5rem',
//               marginBottom: '10px',
//               textShadow: '0 2px 4px rgba(0,0,0,0.3)'
//             }}>
//               📝 {user?.role === "Admin" ? "All Tasks (Admin View)" : "Your Assigned Tasks"}
//             </h1>
//             <p style={{
//               color: isDarkMode ? '#cccccc' : 'rgba(255,255,255,0.9)',
//               fontSize: '1.1rem'
//             }}>
//               Manage and track your tasks efficiently
//             </p>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="stats-grid" style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '20px',
//           marginBottom: '30px'
//         }}>
//           <div className="stat-card glass-card" style={{
//             padding: '20px',
//             textAlign: 'center'
//           }}>
//             <div className="stat-icon" style={{
//               background: 'linear-gradient(45deg, #667eea, #764ba2)',
//               color: 'white',
//               width: '50px',
//               height: '50px',
//               borderRadius: '50%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               margin: '0 auto 15px'
//             }}>
//               <FaTasks size={20} />
//             </div>
//             <div className="stat-number" style={{
//               fontSize: '1.8rem',
//               fontWeight: 'bold',
//               color: isDarkMode ? '#ffffff' : '#ffffff',
//               textShadow: '0 2px 4px rgba(0,0,0,0.3)'
//             }}>
//               {stats.totalTasks}
//             </div>
//             <div className="stat-label" style={{
//               color: isDarkMode ? '#cccccc' : 'rgba(255,255,255,0.9)',
//               fontSize: '0.9rem'
//             }}>
//               Total Tasks
//             </div>
//           </div>

//           <div className="stat-card glass-card" style={{
//             padding: '20px',
//             textAlign: 'center'
//           }}>
//             <div className="stat-icon" style={{
//               background: 'linear-gradient(45deg, #4CAF50, #45a049)',
//               color: 'white',
//               width: '50px',
//               height: '50px',
//               borderRadius: '50%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               margin: '0 auto 15px'
//             }}>
//               <FaCheckCircle size={20} />
//             </div>
//             <div className="stat-number" style={{
//               fontSize: '1.8rem',
//               fontWeight: 'bold',
//               color: isDarkMode ? '#ffffff' : '#ffffff',
//               textShadow: '0 2px 4px rgba(0,0,0,0.3)'
//             }}>
//               {stats.completedTasks}
//             </div>
//             <div className="stat-label" style={{
//               color: isDarkMode ? '#cccccc' : 'rgba(255,255,255,0.9)',
//               fontSize: '0.9rem'
//             }}>
//               Completed
//             </div>
//           </div>

//           <div className="stat-card glass-card" style={{
//             padding: '20px',
//             textAlign: 'center'
//           }}>
//             <div className="stat-icon" style={{
//               background: 'linear-gradient(45deg, #f093fb, #f5576c)',
//               color: 'white',
//               width: '50px',
//               height: '50px',
//               borderRadius: '50%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               margin: '0 auto 15px'
//             }}>
//               <FaClock size={20} />
//             </div>
//             <div className="stat-number" style={{
//               fontSize: '1.8rem',
//               fontWeight: 'bold',
//               color: isDarkMode ? '#ffffff' : '#ffffff',
//               textShadow: '0 2px 4px rgba(0,0,0,0.3)'
//             }}>
//               {stats.pendingTasks}
//             </div>
//             <div className="stat-label" style={{
//               color: isDarkMode ? '#cccccc' : 'rgba(255,255,255,0.9)',
//               fontSize: '0.9rem'
//             }}>
//               Pending
//             </div>
//           </div>
//         </div>

//         {/* Tasks List */}
//         <div className="tasks-section">
//           {tasks.length === 0 ? (
//             <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
//               <div style={{
//                 fontSize: '4rem',
//                 marginBottom: '20px'
//               }}>🎉</div>
//               <h3 style={{
//                 color: isDarkMode ? '#ffffff' : '#ffffff',
//                 fontSize: '1.5rem',
//                 marginBottom: '10px',
//                 textShadow: '0 2px 4px rgba(0,0,0,0.3)'
//               }}>
//                 No tasks {user?.role === "Admin" ? "available" : "assigned to you yet"}
//               </h3>
//               <p style={{
//                 color: isDarkMode ? '#cccccc' : 'rgba(255,255,255,0.9)',
//                 fontSize: '1.1rem'
//               }}>
//                 {user?.role === "Admin" 
//                   ? "Create some tasks to get started!" 
//                   : "You're all caught up! Great work!"
//                 }
//               </p>
//             </div>
//           ) : (
//             <div className="tasks-list">
//               {tasks.map(task => (
//                 <div 
//                   key={task.id} 
//                   className={`task-card ${task.status === "Completed" ? "completed" : ""}`}
//                 >
//                   <div className="task-header" style={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'flex-start',
//                     marginBottom: '15px'
//                   }}>
//                     <div className="task-title-section">
//                       <h3 style={{
//                         color: isDarkMode ? '#ffffff' : '#333333',
//                         fontSize: '1.3rem',
//                         marginBottom: '5px',
//                         textDecoration: task.status === "Completed" ? 'line-through' : 'none'
//                       }}>
//                         {task.title || task.name}
//                       </h3>
//                       {task.description && (
//                         <p style={{
//                           color: isDarkMode ? '#cccccc' : '#666666',
//                           fontSize: '0.95rem',
//                           marginBottom: '10px'
//                         }}>
//                           {task.description}
//                         </p>
//                       )}
//                     </div>
//                     <div className="priority-section">
//                       <span 
//                         className="priority-badge"
//                         style={{
//                           background: getPriorityColor(task.deadline)
//                         }}
//                       >
//                         {getPriorityLabel(task.deadline)}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="task-details" style={{
//                     display: 'grid',
//                     gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//                     gap: '10px',
//                     marginBottom: '15px',
//                     padding: '15px',
//                     background: isDarkMode 
//                       ? 'rgba(255, 255, 255, 0.05)' 
//                       : 'rgba(255, 255, 255, 0.3)',
//                     borderRadius: '10px'
//                   }}>
//                     <div className="detail-item">
//                       <div className="detail-label" style={{
//                         color: isDarkMode ? '#cccccc' : '#666666',
//                         fontSize: '0.9rem',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '8px'
//                       }}>
//                         <FaCalendarAlt /> Deadline:
//                       </div>
//                       <div className="detail-value" style={{
//                         color: isDarkMode ? '#ffffff' : '#333333',
//                         fontWeight: '600'
//                       }}>
//                         {task.deadline}
//                       </div>
//                     </div>

//                     <div className="detail-item">
//                       <div className="detail-label" style={{
//                         color: isDarkMode ? '#cccccc' : '#666666',
//                         fontSize: '0.9rem',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '8px'
//                       }}>
//                         <FaUser /> {user?.role === "Admin" ? "Assigned To:" : "Assigned By:"}
//                       </div>
//                       <div className="detail-value" style={{
//                         color: isDarkMode ? '#ffffff' : '#333333',
//                         fontWeight: '600'
//                       }}>
//                         {user?.role === "Admin" ? task.assignedTo : task.assignedBy}
//                       </div>
//                     </div>

//                     <div className="detail-item">
//                       <div className="detail-label" style={{
//                         color: isDarkMode ? '#cccccc' : '#666666',
//                         fontSize: '0.9rem',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '8px'
//                       }}>
//                         <FaExclamationTriangle /> Status:
//                       </div>
//                       <div className="detail-value" style={{
//                         color: task.status === "Completed" ? "#4CAF50" : "#FF9800",
//                         fontWeight: '600'
//                       }}>
//                         {task.status}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="task-actions">
//                     {task.status === "Pending" ? (
//                       <button 
//                         onClick={() => markAsDone(task.id)}
//                         className="task-button complete-btn"
//                       >
//                         <FaCheckCircle /> Mark as Completed
//                       </button>
//                     ) : (
//                       <button 
//                         onClick={() => undoTask(task.id)}
//                         className="task-button undo-btn"
//                       >
//                         <FaUndo /> Mark as Pending
//                       </button>
//                     )}
                    
//                     {user?.role === "Admin" && (
//                       <button 
//                         onClick={() => deleteTask(task.id)}
//                         className="task-button delete-btn"
//                       >
//                         <FaTrash /> Delete Task
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewTasks;











/////////////////////////////////














// import React, { useEffect, useState } from "react";
// import { FaCheckCircle, FaUndo, FaTrash } from "react-icons/fa";

// const ViewTask = () => {
//   const [user, setUser] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

//   useEffect(() => {
//     const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     setUser(currentUser);
//     loadTasks(currentUser);
//   }, []);

//   const loadTasks = (currentUser) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     let userTasks = [];

//     if (currentUser.role === "Admin") {
//       userTasks = allTasks;
//     } else {
//       userTasks = allTasks.filter((task) => task.assignedTo === currentUser.email);
//     }

//     const total = userTasks.length;
//     const completed = userTasks.filter((task) => task.status === "Completed").length;
//     const pending = total - completed;

//     setTasks(userTasks);
//     setStats({ total, completed, pending });
//   };

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Completed" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const undoTask = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Pending" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const deleteTask = (taskId) => {
//     const updatedTasks = tasks.filter((task) => task.id !== taskId);
//     updateStorage(updatedTasks);
//   };

//   const updateStorage = (updatedUserTasks) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//     const newAllTasks = allTasks.map((task) => {
//       const updatedTask = updatedUserTasks.find((t) => t.id === task.id);
//       return updatedTask || task;
//     }).filter((task) => updatedUserTasks.find((t) => t.id === task.id));

//     localStorage.setItem("tasks", JSON.stringify(newAllTasks));
//     loadTasks(user);
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//       <h2 style={{ color: "#333", marginBottom: "10px" }}>All Your Tasks</h2>

//       <div style={{ display: "flex", justifyContent: "space-around", marginBottom: "20px" }}>
//         <div><strong>Total Tasks</strong><br />{stats.total}</div>
//         <div><strong>Completed</strong><br />{stats.completed}</div>
//         <div><strong>Pending Alerts</strong><br />{stats.pending}</div>
//       </div>

//       {tasks.length === 0 ? (
//         <p>No tasks found.</p>
//       ) : (
//         tasks.map((task) => (
//           <div key={task.id} style={taskCardStyle}>
//             <h4>{task.title}</h4>
//             <p><strong>Deadline:</strong> {task.deadline}</p>
//             <p><strong>Status:</strong> {task.status}</p>
//             <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
//               {user?.role !== "Admin" && (
//                 task.status === "Pending" ? (
//                   <button onClick={() => markAsDone(task.id)} style={completeButtonStyle}>
//                     <FaCheckCircle /> Mark as Completed
//                   </button>
//                 ) : (
//                   <button onClick={() => undoTask(task.id)} style={undoButtonStyle}>
//                     <FaUndo /> Mark as Pending
//                   </button>
//                 )
//               )}

//               {user?.role === "Admin" && (
//                 <button onClick={() => deleteTask(task.id)} style={deleteButtonStyle}>
//                   <FaTrash /> Delete Task
//                 </button>
//               )}
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// // 🔽 Styles
// const completeButtonStyle = {
//   backgroundColor: "#28a745",
//   color: "#fff",
//   border: "none",
//   padding: "8px 12px",
//   borderRadius: "4px",
//   cursor: "pointer"
// };

// const undoButtonStyle = {
//   backgroundColor: "#ffc107",
//   color: "#000",
//   border: "none",
//   padding: "8px 12px",
//   borderRadius: "4px",
//   cursor: "pointer"
// };

// const deleteButtonStyle = {
//   backgroundColor: "#dc3545",
//   color: "#fff",
//   border: "none",
//   padding: "8px 12px",
//   borderRadius: "4px",
//   cursor: "pointer"
// };

// const taskCardStyle = {
//   border: "1px solid #ccc",
//   padding: "15px",
//   marginBottom: "10px",
//   borderRadius: "8px",
//   backgroundColor: "#f9f9f9"
// };

// export default ViewTask;










///////////////////////////////11111111111111111111111


// import React, { useEffect, useState } from "react";
// import { FaCheckCircle, FaUndo, FaTrash, FaClock, FaUser, FaCalendarAlt } from "react-icons/fa";

// const ViewTask = () => {
//   const [user, setUser] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
//   const [filter, setFilter] = useState('all');

//   useEffect(() => {
//     const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     setUser(currentUser);
//     loadTasks(currentUser);
//   }, []);

//   const loadTasks = (currentUser) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const userTasks =
//       currentUser.role === "Admin"
//         ? allTasks
//         : allTasks.filter((task) => task.assignedTo === currentUser.email);

//     const total = userTasks.length;
//     const completed = userTasks.filter((task) => task.status === "Completed").length;
//     const pending = total - completed;

//     setTasks(userTasks);
//     setStats({ total, completed, pending });
//   };

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Completed" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const undoTask = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Pending" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const deleteTask = (taskId) => {
//     const updatedTasks = tasks.filter((task) => task.id !== taskId);
//     updateStorage(updatedTasks);
//   };

//   const updateStorage = (updatedUserTasks) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const newAllTasks = allTasks.map((task) => {
//       const updatedTask = updatedUserTasks.find((t) => t.id === task.id);
//       return updatedTask || task;
//     }).filter((task) => updatedUserTasks.find((t) => t.id === task.id));

//     localStorage.setItem("tasks", JSON.stringify(newAllTasks));
//     loadTasks(user);
//   };

//   const filteredTasks = tasks.filter(task => {
//     if (filter === 'completed') return task.status === 'Completed';
//     if (filter === 'pending') return task.status === 'Pending';
//     return true;
//   });

//   const getTaskPriority = (deadline) => {
//     const today = new Date();
//     const taskDeadline = new Date(deadline);
//     const diffTime = taskDeadline - today;
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
//     if (diffDays < 0) return 'overdue';
//     if (diffDays <= 2) return 'urgent';
//     if (diffDays <= 7) return 'high';
//     return 'normal';
//   };

//   return (
//     <div>
//       <style>{`
//         * {
//           box-sizing: border-box;
//         }
        
//         body {
//           background: #0f0f23;
//           background-image: 
//             radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
//             radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
//             radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%);
//           min-height: 100vh;
//           margin: 0;
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
//           color: #ffffff;
//         }

//         .app-container {
//           min-height: 100vh;
//           padding: 2rem;
//           position: relative;
//         }

//         .floating-particles {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           pointer-events: none;
//           z-index: 1;
//         }

//         .particle {
//           position: absolute;
//           width: 4px;
//           height: 4px;
//           background: rgba(255, 255, 255, 0.1);
//           border-radius: 50%;
//           animation: float 20s infinite linear;
//         }

//         @keyframes float {
//           0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
//           10% { opacity: 1; }
//           90% { opacity: 1; }
//           100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
//         }

//         .main-container {
//           max-width: 1200px;
//           margin: 0 auto;
//           position: relative;
//           z-index: 2;
//         }

//         .header {
//           text-align: center;
//           margin-bottom: 3rem;
//           position: relative;
//         }

//         .main-title {
//           font-size: 3.5rem;
//           font-weight: 800;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 1rem;
//           position: relative;
//           display: inline-block;
//         }

//         .main-title::after {
//           content: '';
//           position: absolute;
//           bottom: -10px;
//           left: 50%;
//           transform: translateX(-50%);
//           width: 100px;
//           height: 4px;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           border-radius: 2px;
//           animation: pulse-line 2s ease-in-out infinite;
//         }

//         @keyframes pulse-line {
//           0%, 100% { opacity: 0.5; transform: translateX(-50%) scaleX(1); }
//           50% { opacity: 1; transform: translateX(-50%) scaleX(1.2); }
//         }

//         .subtitle {
//           font-size: 1.2rem;
//           color: rgba(255, 255, 255, 0.7);
//           font-weight: 400;
//         }

//         .dashboard-stats {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 2rem;
//           margin-bottom: 3rem;
//         }

//         .stat-card {
//           background: rgba(255, 255, 255, 0.05);
//           backdrop-filter: blur(20px);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           border-radius: 24px;
//           padding: 2rem;
//           position: relative;
//           overflow: hidden;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           cursor: pointer;
//         }

//         .stat-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
//           opacity: 0;
//           transition: opacity 0.4s ease;
//         }

//         .stat-card:hover {
//           transform: translateY(-8px) scale(1.02);
//           box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
//           border-color: rgba(102, 126, 234, 0.4);
//         }

//         .stat-card:hover::before {
//           opacity: 1;
//         }

//         .stat-icon {
//           width: 60px;
//           height: 60px;
//           border-radius: 16px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 24px;
//           margin-bottom: 1rem;
//           position: relative;
//           z-index: 2;
//         }

//         .stat-icon.total { background: linear-gradient(135deg, #667eea, #764ba2); }
//         .stat-icon.completed { background: linear-gradient(135deg, #11998e, #38ef7d); }
//         .stat-icon.pending { background: linear-gradient(135deg, #ffecd2, #fcb69f); color: #333; }

//         .stat-number {
//           font-size: 2.8rem;
//           font-weight: 800;
//           margin-bottom: 0.5rem;
//           position: relative;
//           z-index: 2;
//         }

//         .stat-label {
//           font-size: 1rem;
//           color: rgba(255, 255, 255, 0.8);
//           font-weight: 500;
//           position: relative;
//           z-index: 2;
//         }

//         .filter-tabs {
//           display: flex;
//           justify-content: center;
//           margin-bottom: 2rem;
//           background: rgba(255, 255, 255, 0.05);
//           backdrop-filter: blur(10px);
//           border-radius: 16px;
//           padding: 8px;
//           width: fit-content;
//           margin-left: auto;
//           margin-right: auto;
//           border: 1px solid rgba(255, 255, 255, 0.1);
//         }

//         .filter-tab {
//           padding: 12px 24px;
//           border: none;
//           background: transparent;
//           color: rgba(255, 255, 255, 0.6);
//           cursor: pointer;
//           border-radius: 12px;
//           transition: all 0.3s ease;
//           font-weight: 500;
//           position: relative;
//         }

//         .filter-tab.active {
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           color: white;
//           transform: scale(1.05);
//         }

//         .filter-tab:hover:not(.active) {
//           color: white;
//           background: rgba(255, 255, 255, 0.1);
//         }

//         .tasks-grid {
//           display: grid;
//           gap: 1.5rem;
//           animation: fadeInUp 0.6s ease;
//         }

//         .task-card {
//           background: rgba(255, 255, 255, 0.03);
//           backdrop-filter: blur(20px);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           border-radius: 20px;
//           padding: 1.5rem;
//           position: relative;
//           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//           overflow: hidden;
//         }

//         .task-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 4px;
//           height: 100%;
//           transition: all 0.3s ease;
//         }

//         .task-card.priority-urgent::before { background: linear-gradient(180deg, #ff6b6b, #ee5a24); }
//         .task-card.priority-high::before { background: linear-gradient(180deg, #feca57, #ff9ff3); }
//         .task-card.priority-normal::before { background: linear-gradient(180deg, #48dbfb, #0abde3); }
//         .task-card.priority-overdue::before { background: linear-gradient(180deg, #ff3838, #ff0000); }

//         .task-card.completed {
//           opacity: 0.7;
//         }

//         .task-card.completed::before {
//           background: linear-gradient(180deg, #11998e, #38ef7d);
//         }

//         .task-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
//           border-color: rgba(102, 126, 234, 0.4);
//         }

//         .task-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           margin-bottom: 1rem;
//         }

//         .task-title {
//           font-size: 1.3rem;
//           font-weight: 600;
//           color: #ffffff;
//           margin: 0;
//           flex: 1;
//           margin-right: 1rem;
//         }

//         .task-status {
//           padding: 6px 12px;
//           border-radius: 20px;
//           font-size: 0.75rem;
//           font-weight: 600;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         .task-status.completed {
//           background: linear-gradient(135deg, #11998e, #38ef7d);
//           color: white;
//         }

//         .task-status.pending {
//           background: linear-gradient(135deg, #ffecd2, #fcb69f);
//           color: #333;
//         }

//         .task-details {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 1rem;
//           margin-bottom: 1.5rem;
//         }

//         .task-detail {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           color: rgba(255, 255, 255, 0.8);
//           font-size: 0.9rem;
//         }

//         .task-detail-icon {
//           color: #667eea;
//           font-size: 14px;
//         }

//         .task-actions {
//           display: flex;
//           gap: 12px;
//           flex-wrap: wrap;
//         }

//         .action-btn {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           padding: 10px 16px;
//           border: none;
//           border-radius: 12px;
//           font-weight: 500;
//           font-size: 0.9rem;
//           cursor: pointer;
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           position: relative;
//           overflow: hidden;
//         }

//         .action-btn::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: rgba(255, 255, 255, 0.2);
//           transition: left 0.3s ease;
//         }

//         .action-btn:hover::before {
//           left: 0;
//         }

//         .action-btn:hover {
//           transform: translateY(-2px);
//         }

//         .btn-complete {
//           background: linear-gradient(135deg, #11998e, #38ef7d);
//           color: white;
//           box-shadow: 0 4px 15px rgba(17, 153, 142, 0.4);
//         }

//         .btn-complete:hover {
//           box-shadow: 0 6px 20px rgba(17, 153, 142, 0.6);
//         }

//         .btn-undo {
//           background: linear-gradient(135deg, #f093fb, #f5576c);
//           color: white;
//           box-shadow: 0 4px 15px rgba(240, 147, 251, 0.4);
//         }

//         .btn-undo:hover {
//           box-shadow: 0 6px 20px rgba(240, 147, 251, 0.6);
//         }

//         .btn-delete {
//           background: linear-gradient(135deg, #ff6b6b, #ee5a24);
//           color: white;
//           box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
//         }

//         .btn-delete:hover {
//           box-shadow: 0 6px 20px rgba(255, 107, 107, 0.6);
//         }

//         .empty-state {
//           text-align: center;
//           padding: 4rem 2rem;
//           color: rgba(255, 255, 255, 0.6);
//         }

//         .empty-state-icon {
//           font-size: 4rem;
//           margin-bottom: 1rem;
//           opacity: 0.5;
//         }

//         .empty-state-text {
//           font-size: 1.2rem;
//           margin-bottom: 0.5rem;
//         }

//         .empty-state-subtext {
//           font-size: 1rem;
//           opacity: 0.7;
//         }

//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .task-card {
//           animation: fadeInUp 0.5s ease forwards;
//           animation-delay: calc(var(--animation-order) * 0.1s);
//           opacity: 0;
//         }

//         @media (max-width: 768px) {
//           .main-title {
//             font-size: 2.5rem;
//           }
          
//           .dashboard-stats {
//             grid-template-columns: 1fr;
//           }
          
//           .task-details {
//             grid-template-columns: 1fr;
//           }
          
//           .task-actions {
//             justify-content: center;
//           }
          
//           .filter-tabs {
//             flex-direction: column;
//             width: 200px;
//           }
//         }
//       `}</style>

//       <div className="app-container">
//         <div className="floating-particles">
//           {[...Array(20)].map((_, i) => (
//             <div 
//               key={i}
//               className="particle"
//               style={{
//                 left: `${Math.random() * 100}%`,
//                 animationDelay: `${Math.random() * 20}s`,
//                 animationDuration: `${20 + Math.random() * 10}s`
//               }}
//             />
//           ))}
//         </div>

//         <div className="main-container">
//           <div className="header">
//             <h1 className="main-title">Task Dashboard</h1>
//             <p className="subtitle">Manage and track your tasks with style</p>
//           </div>

//           <div className="dashboard-stats">
//             <div className="stat-card">
//               <div className="stat-icon total">
//                 <FaUser />
//               </div>
//               <div className="stat-number">{stats.total}</div>
//               <div className="stat-label">Total Tasks</div>
//             </div>
            
//             <div className="stat-card">
//               <div className="stat-icon completed">
//                 <FaCheckCircle />
//               </div>
//               <div className="stat-number">{stats.completed}</div>
//               <div className="stat-label">Completed</div>
//             </div>
            
//             <div className="stat-card">
//               <div className="stat-icon pending">
//                 <FaClock />
//               </div>
//               <div className="stat-number">{stats.pending}</div>
//               <div className="stat-label">Pending</div>
//             </div>
//           </div>

//           <div className="filter-tabs">
//             <button 
//               className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
//               onClick={() => setFilter('all')}
//             >
//               All Tasks
//             </button>
//             <button 
//               className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
//               onClick={() => setFilter('pending')}
//             >
//               Pending
//             </button>
//             <button 
//               className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
//               onClick={() => setFilter('completed')}
//             >
//               Completed
//             </button>
//           </div>

//           <div className="tasks-grid">
//             {filteredTasks.length === 0 ? (
//               <div className="empty-state">
//                 <div className="empty-state-icon">📋</div>
//                 <div className="empty-state-text">No tasks found</div>
//                 <div className="empty-state-subtext">
//                   {filter === 'all' ? 'Create your first task to get started!' : `No ${filter} tasks at the moment.`}
//                 </div>
//               </div>
//             ) : (
//               filteredTasks.map((task, index) => (
//                 <div 
//                   key={task.id}
//                   className={`task-card priority-${getTaskPriority(task.deadline)} ${task.status === 'Completed' ? 'completed' : ''}`}
//                   style={{'--animation-order': index}}
//                 >
//                   <div className="task-header">
//                     <h3 className="task-title">{task.title}</h3>
//                     <span className={`task-status ${task.status.toLowerCase()}`}>
//                       {task.status}
//                     </span>
//                   </div>

//                   <div className="task-details">
//                     <div className="task-detail">
//                       <FaCalendarAlt className="task-detail-icon" />
//                       <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>
//                     </div>
//                     {task.assignedBy && (
//                       <div className="task-detail">
//                         <FaUser className="task-detail-icon" />
//                         <span>Assigned by: {task.assignedBy}</span>
//                       </div>
//                     )}
//                   </div>

//                   <div className="task-actions">
//                     {user?.role !== "Admin" && task.status === "Pending" && (
//                       <button 
//                         className="action-btn btn-complete" 
//                         onClick={() => markAsDone(task.id)}
//                       >
//                         <FaCheckCircle /> Complete
//                       </button>
//                     )}
//                     {user?.role !== "Admin" && task.status === "Completed" && (
//                       <button 
//                         className="action-btn btn-undo" 
//                         onClick={() => undoTask(task.id)}
//                       >
//                         <FaUndo /> Undo
//                       </button>
//                     )}
//                     {user?.role === "Admin" && (
//                       <button 
//                         className="action-btn btn-delete" 
//                         onClick={() => deleteTask(task.id)}
//                       >
//                         <FaTrash /> Delete
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewTask;













////////////////////////222222222222222222222



















// import React, { useEffect, useState } from "react";
// import { FaCheckCircle, FaUndo, FaTrash, FaClock, FaUser, FaCalendarAlt } from "react-icons/fa";
// import './styles.css';
// import Sidebar from "./Sidebar";
// const ViewTask = () => {
//   const [user, setUser] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
//   const [filter, setFilter] = useState('all');

//   useEffect(() => {
//     const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     setUser(currentUser);
//     loadTasks(currentUser);
//   }, []);

//   const loadTasks = (currentUser) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const userTasks =
//       currentUser.role === "Admin"
//         ? allTasks
//         : allTasks.filter((task) => task.assignedTo === currentUser.email);

//     const total = userTasks.length;
//     const completed = userTasks.filter((task) => task.status === "Completed").length;
//     const pending = total - completed;

//     setTasks(userTasks);
//     setStats({ total, completed, pending });
//   };

//   const markAsDone = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Completed" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const undoTask = (taskId) => {
//     const updatedTasks = tasks.map((task) =>
//       task.id === taskId ? { ...task, status: "Pending" } : task
//     );
//     updateStorage(updatedTasks);
//   };

//   const deleteTask = (taskId) => {
//     const updatedTasks = tasks.filter((task) => task.id !== taskId);
//     updateStorage(updatedTasks);
//   };

//   const updateStorage = (updatedUserTasks) => {
//     const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
//     const newAllTasks = allTasks.map((task) => {
//       const updatedTask = updatedUserTasks.find((t) => t.id === task.id);
//       return updatedTask || task;
//     }).filter((task) => updatedUserTasks.find((t) => t.id === task.id));

//     localStorage.setItem("tasks", JSON.stringify(newAllTasks));
//     loadTasks(user);
//   };

//   const filteredTasks = tasks.filter(task => {
//     if (filter === 'completed') return task.status === 'Completed';
//     if (filter === 'pending') return task.status === 'Pending';
//     return true;
//   });

//   const getTaskPriority = (deadline) => {
//     const today = new Date();
//     const taskDeadline = new Date(deadline);
//     const diffTime = taskDeadline - today;
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
//     if (diffDays < 0) return 'overdue';
//     if (diffDays <= 2) return 'urgent';
//     if (diffDays <= 7) return 'high';
//     return 'normal';
//   };

//   return (

    
//     <div className="app-container">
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

//       <div className="main-container">
//         <div className="header">
//           <h1 className="main-title">Task Dashboard</h1>
//           <p className="subtitle">Manage and track your tasks with style</p>
//         </div>

//         <div className="dashboard-stats">
//           <div className="stat-card">
//             <div className="stat-icon total">
//               <FaUser />
//             </div>
//             <div className="stat-number">{stats.total}</div>
//             <div className="stat-label">Total Tasks</div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon completed">
//               <FaCheckCircle />
//             </div>
//             <div className="stat-number">{stats.completed}</div>
//             <div className="stat-label">Completed</div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon pending">
//               <FaClock />
//             </div>
//             <div className="stat-number">{stats.pending}</div>
//             <div className="stat-label">Pending</div>
//           </div>
//         </div>

//         <div className="filter-tabs">
//           <button 
//             className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
//             onClick={() => setFilter('all')}
//           >
//             All Tasks
//           </button>
//           <button 
//             className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
//             onClick={() => setFilter('pending')}
//           >
//             Pending
//           </button>
//           <button 
//             className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
//             onClick={() => setFilter('completed')}
//           >
//             Completed
//           </button>
//         </div>

//         <div className="tasks-grid">
//           {filteredTasks.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-state-icon">📋</div>
//               <div className="empty-state-text">No tasks found</div>
//               <div className="empty-state-subtext">
//                 {filter === 'all' ? 'Create your first task to get started!' : `No ${filter} tasks at the moment.`}
//               </div>
//             </div>
//           ) : (
//             filteredTasks.map((task, index) => (
//               <div 
//                 key={task.id}
//                 className={`task-card priority-${getTaskPriority(task.deadline)} ${task.status === 'Completed' ? 'completed' : ''}`}
//                 style={{'--animation-order': index}}
//               >
//                 <div className="task-header">
//                   <h3 className="task-title">{task.title}</h3>
//                   <span className={`task-status ${task.status.toLowerCase()}`}>
//                     {task.status}
//                   </span>
//                 </div>

//                 <div className="task-details">
//                   <div className="task-detail">
//                     <FaCalendarAlt className="task-detail-icon" />
//                     <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>
//                   </div>
//                   {task.assignedBy && (
//                     <div className="task-detail">
//                       <FaUser className="task-detail-icon" />
//                       <span>Assigned by: {task.assignedBy}</span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="task-actions">
//                   {user?.role !== "Admin" && task.status === "Pending" && (
//                     <button 
//                       className="action-btn btn-complete" 
//                       onClick={() => markAsDone(task.id)}
//                     >
//                       <FaCheckCircle /> Complete
//                     </button>
//                   )}
//                   {user?.role !== "Admin" && task.status === "Completed" && (
//                     <button 
//                       className="action-btn btn-undo" 
//                       onClick={() => undoTask(task.id)}
//                     >
//                       <FaUndo /> Undo
//                     </button>
//                   )}
//                   {user?.role === "Admin" && (
//                     <button 
//                       className="action-btn btn-delete" 
//                       onClick={() => deleteTask(task.id)}
//                     >
//                       <FaTrash /> Delete
//                     </button>
//                   )}
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewTask;



























import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaUndo, FaTrash, FaClock, FaUser, FaCalendarAlt } from "react-icons/fa";
import './styles.css';
import Sidebar from "./Sidebar";

const ViewTask = () => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [filter, setFilter] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(currentUser);
    loadTasks(currentUser);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const loadTasks = (currentUser) => {
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const userTasks =
      currentUser.role === "Admin"
        ? allTasks
        : allTasks.filter((task) => task.assignedTo === currentUser.email);

    const total = userTasks.length;
    const completed = userTasks.filter((task) => task.status === "Completed").length;
    const pending = total - completed;

    setTasks(userTasks);
    setStats({ total, completed, pending });
  };

  const markAsDone = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: "Completed" } : task
    );
    updateStorage(updatedTasks);
  };

  const undoTask = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: "Pending" } : task
    );
    updateStorage(updatedTasks);
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    updateStorage(updatedTasks);
  };

  const updateStorage = (updatedUserTasks) => {
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const newAllTasks = allTasks.map((task) => {
      const updatedTask = updatedUserTasks.find((t) => t.id === task.id);
      return updatedTask || task;
    }).filter((task) => updatedUserTasks.find((t) => t.id === task.id));

    localStorage.setItem("tasks", JSON.stringify(newAllTasks));
    loadTasks(user);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.status === 'Completed';
    if (filter === 'pending') return task.status === 'Pending';
    return true;
  });

  const getTaskPriority = (deadline) => {
    const today = new Date();
    const taskDeadline = new Date(deadline);
    const diffTime = taskDeadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'overdue';
    if (diffDays <= 2) return 'urgent';
    if (diffDays <= 7) return 'high';
    return 'normal';
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: isDarkMode ? '#0F172A' : '#F8FAFC' }}>
      <Sidebar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      
      <main style={{
        flex: 1,
        marginLeft: '280px',
        background: isDarkMode ? '#0F172A' : '#F8FAFC',
        transition: 'background-color 0.3s ease',
        padding: '32px'
      }}>
        <div className="app-container">
          <div className="floating-particles">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 20}s`,
                  animationDuration: `${20 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>

          <div className="main-container">
            <div className="header">
              <h1 className="main-title" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>Task Dashboard</h1>
              <p className="subtitle" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>Manage and track your tasks with style</p>
            </div>

            <div className="dashboard-stats">
              <div className="stat-card" style={{
                background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              }}>
                <div className="stat-icon total">
                  <FaUser />
                </div>
                <div className="stat-number" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>{stats.total}</div>
                <div className="stat-label" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>Total Tasks</div>
              </div>
              
              <div className="stat-card" style={{
                background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              }}>
                <div className="stat-icon completed">
                  <FaCheckCircle />
                </div>
                <div className="stat-number" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>{stats.completed}</div>
                <div className="stat-label" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>Completed</div>
              </div>
              
              <div className="stat-card" style={{
                background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
              }}>
                <div className="stat-icon pending">
                  <FaClock />
                </div>
                <div className="stat-number" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>{stats.pending}</div>
                <div className="stat-label" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>Pending</div>
              </div>
            </div>

            <div className="filter-tabs">
              <button 
                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
                style={{
                  background: filter === 'all' ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' : 'transparent',
                  color: filter === 'all' ? 'white' : isDarkMode ? '#94A3B8' : '#64748B',
                  border: `1px solid ${filter === 'all' ? '#3B82F6' : isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
                }}
              >
                All Tasks
              </button>
              <button 
                className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
                onClick={() => setFilter('pending')}
                style={{
                  background: filter === 'pending' ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' : 'transparent',
                  color: filter === 'pending' ? 'white' : isDarkMode ? '#94A3B8' : '#64748B',
                  border: `1px solid ${filter === 'pending' ? '#3B82F6' : isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
                }}
              >
                Pending
              </button>
              <button 
                className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
                style={{
                  background: filter === 'completed' ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' : 'transparent',
                  color: filter === 'completed' ? 'white' : isDarkMode ? '#94A3B8' : '#64748B',
                  border: `1px solid ${filter === 'completed' ? '#3B82F6' : isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(226, 232, 240, 0.6)'}`,
                }}
              >
                Completed
              </button>
            </div>

            <div className="tasks-grid">
              {filteredTasks.length === 0 ? (
                <div className="empty-state" style={{
                  background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                }}>
                  <div className="empty-state-icon">📋</div>
                  <div className="empty-state-text" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>No tasks found</div>
                  <div className="empty-state-subtext" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>
                    {filter === 'all' ? 'Create your first task to get started!' : `No ${filter} tasks at the moment.`}
                  </div>
                </div>
              ) : (
                filteredTasks.map((task, index) => (
                  <div 
                    key={task.id}
                    className={`task-card priority-${getTaskPriority(task.deadline)} ${task.status === 'Completed' ? 'completed' : ''}`}
                    style={{
                      '--animation-order': index,
                      background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                      border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
                    }}
                  >
                    <div className="task-header">
                      <h3 className="task-title" style={{ color: isDarkMode ? '#F1F5F9' : '#111827' }}>{task.title}</h3>
                      <span className={`task-status ${task.status.toLowerCase()}`} style={{
                        background: task.status === 'Completed' ? '#10B981' : '#F59E0B',
                        color: 'white'
                      }}>
                        {task.status}
                      </span>
                    </div>

                    <div className="task-details">
                      <div className="task-detail" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>
                        <FaCalendarAlt className="task-detail-icon" />
                        <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>
                      </div>
                      {task.assignedBy && (
                        <div className="task-detail" style={{ color: isDarkMode ? '#94A3B8' : '#64748B' }}>
                          <FaUser className="task-detail-icon" />
                          <span>Assigned by: {task.assignedBy}</span>
                        </div>
                      )}
                    </div>

                    <div className="task-actions">
                      {user?.role !== "Admin" && task.status === "Pending" && (
                        <button 
                          className="action-btn btn-complete" 
                          onClick={() => markAsDone(task.id)}
                          style={{
                            background: '#10B981',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = '#059669';
                            e.target.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = '#10B981';
                            e.target.style.transform = 'translateY(0)';
                          }}
                        >
                          <FaCheckCircle /> Complete
                        </button>
                      )}
                      {user?.role !== "Admin" && task.status === "Completed" && (
                        <button 
                          className="action-btn btn-undo" 
                          onClick={() => undoTask(task.id)}
                          style={{
                            background: '#3B82F6',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = '#1D4ED8';
                            e.target.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = '#3B82F6';
                            e.target.style.transform = 'translateY(0)';
                          }}
                        >
                          <FaUndo /> Undo
                        </button>
                      )}
                      {user?.role === "Admin" && (
                        <button 
                          className="action-btn btn-delete" 
                          onClick={() => deleteTask(task.id)}
                          style={{
                            background: '#EF4444',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = '#DC2626';
                            e.target.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = '#EF4444';
                            e.target.style.transform = 'translateY(0)';
                          }}
                        >
                          <FaTrash /> Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ViewTask;