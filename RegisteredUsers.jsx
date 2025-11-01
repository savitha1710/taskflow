






// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const RegisteredUsers = () => {
//   const navigate = useNavigate();
//   const [users, setUsers] = useState([]);
//   const [loggedInUser, setLoggedInUser] = useState(null);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     } else {
//       setLoggedInUser(user);
//     }

//     const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
//     setUsers(storedUsers);
//   }, [navigate]);

//   const handleDelete = (email) => {
//     const updatedUsers = users.filter(u => u.email !== email);
//     setUsers(updatedUsers);
//     localStorage.setItem("users", JSON.stringify(updatedUsers));
//   };

//   return (
//     <div className="registered-users-container">
//       <h2>Registered Users</h2>
//       {users.length === 0 ? (
//         <p>No registered users found.</p>
//       ) : (
//         <table border="1" cellPadding="10">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Mobile</th>
//               <th>Role</th>
//               {loggedInUser?.role === "Admin" && <th>Action</th>}
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u, index) => (
//               <tr key={index}>
//                 <td>{u.name}</td>
//                 <td>{u.email}</td>
//                 <td>{u.mobile}</td>
//                 <td>{u.role}</td>
//                 {loggedInUser?.role === "Admin" && (
//                   <td>
//                     <button
//                       style={{
//                         backgroundColor: "red",
//                         color: "white",
//                         padding: "5px 10px",
//                         border: "none",
//                         borderRadius: "4px",
//                         cursor: "pointer"
//                       }}
//                       onClick={() => handleDelete(u.email)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default RegisteredUsers;













/////////////////////











// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const RegisteredUsers = () => {
//   const navigate = useNavigate();
//   const [users, setUsers] = useState([]);
//   const [loggedInUser, setLoggedInUser] = useState(null);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") {
//       navigate("/login");
//     } else {
//       setLoggedInUser(user);
//     }

//     const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
//     setUsers(storedUsers);
//   }, [navigate]);

//   const handleDelete = (email) => {
//     const updatedUsers = users.filter(u => u.email !== email);
//     setUsers(updatedUsers);
//     localStorage.setItem("users", JSON.stringify(updatedUsers));
//   };

//   const styles = {
//     container: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       fontFamily: 'Segoe UI, sans-serif',
//       padding: '20px'
//     },
//     glassBox: {
//       background: 'rgba(255, 255, 255, 0.1)',
//       backdropFilter: 'blur(25px)',
//       WebkitBackdropFilter: 'blur(25px)',
//       padding: '40px',
//       borderRadius: '24px',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//       boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
//       width: '100%',
//       maxWidth: '900px',
//       overflowX: 'auto'
//     },
//     heading: {
//       textAlign: 'center',
//       marginBottom: '30px',
//       color: 'white',
//       fontSize: '28px',
//       fontWeight: '700',
//       textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       backgroundColor: 'rgba(255, 255, 255, 0.05)',
//       color: 'white'
//     },
//     th: {
//       padding: '12px',
//       borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
//       background: 'rgba(255, 255, 255, 0.1)'
//     },
//     td: {
//       padding: '12px',
//       borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
//       textAlign: 'center'
//     },
//     deleteBtn: {
//       backgroundColor: '#ff4d4f',
//       color: 'white',
//       padding: '8px 14px',
//       border: 'none',
//       borderRadius: '6px',
//       cursor: 'pointer',
//       fontWeight: '600',
//       transition: 'background-color 0.3s ease'
//     },
//     noUsers: {
//       color: 'white',
//       fontSize: '18px',
//       textAlign: 'center',
//       marginTop: '20px'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.glassBox}>
//         <h2 style={styles.heading}>Registered Users</h2>
//         {users.length === 0 ? (
//           <p style={styles.noUsers}>No registered users found.</p>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>Name</th>
//                 <th style={styles.th}>Email</th>
//                 <th style={styles.th}>Mobile</th>
//                 <th style={styles.th}>Role</th>
//                 {loggedInUser?.role === "Admin" && <th style={styles.th}>Action</th>}
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u, index) => (
//                 <tr key={index}>
//                   <td style={styles.td}>{u.name}</td>
//                   <td style={styles.td}>{u.email}</td>
//                   <td style={styles.td}>{u.mobile}</td>
//                   <td style={styles.td}>{u.role}</td>
//                   {loggedInUser?.role === "Admin" && (
//                     <td style={styles.td}>
//                       <button
//                         style={styles.deleteBtn}
//                         onMouseOver={(e) => e.target.style.backgroundColor = '#d9363e'}
//                         onMouseOut={(e) => e.target.style.backgroundColor = '#ff4d4f'}
//                         onClick={() => handleDelete(u.email)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   )}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RegisteredUsers;








////////////////////1111111111111111111111


// // RegisteredUsers Component
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const RegisteredUsers = () => {
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") navigate("/login");
//     const stored = JSON.parse(localStorage.getItem("users")) || [];
//     setUsers(stored);
//   }, [navigate]);

//   const handleDelete = (email) => {
//     const updated = users.filter((u) => u.email !== email);
//     setUsers(updated);
//     localStorage.setItem("users", JSON.stringify(updated));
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
//         .container {
//           max-width: 800px;
//           margin: 2rem auto;
//           padding: 2rem;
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
//         table {
//           width: 100%;
//           border-collapse: collapse;
//           margin-top: 1rem;
//           background: white;
//           border-radius: 15px;
//           overflow: hidden;
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
//         }
//         th {
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           color: white;
//           padding: 15px;
//           text-align: left;
//           font-weight: 600;
//           text-transform: uppercase;
//           font-size: 0.9rem;
//           letter-spacing: 0.5px;
//         }
//         td {
//           padding: 15px;
//           border-bottom: 1px solid #f0f0f0;
//           color: #555;
//           font-weight: 500;
//         }
//         tr:hover {
//           background-color: #f8f9ff;
//           transition: background-color 0.3s ease;
//         }
//         tr:last-child td {
//           border-bottom: none;
//         }
//         .delete-btn {
//           background: linear-gradient(135deg, #ff6b6b, #ee5a24);
//           color: white;
//           border: none;
//           padding: 8px 16px;
//           border-radius: 25px;
//           cursor: pointer;
//           font-weight: 600;
//           font-size: 0.9rem;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
//         }
//         .delete-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
//         }
//         .no-users {
//           text-align: center;
//           color: #666;
//           font-size: 1.1rem;
//           padding: 2rem;
//           background: #f8f9ff;
//           border-radius: 15px;
//           margin-top: 1rem;
//         }
//       `}</style>

//       <div className="container">
//         <h2>Registered Users</h2>
//         {users.length === 0 ? (
//           <p className="no-users">No users found.</p>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Mobile</th>
//                 <th>Role</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u, i) => (
//                 <tr key={i}>
//                   <td>{u.name}</td>
//                   <td>{u.email}</td>
//                   <td>{u.mobile}</td>
//                   <td>{u.role}</td>
//                   <td>
//                     <button 
//                       className="delete-btn" 
//                       onClick={() => handleDelete(u.email)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RegisteredUsers;






////////////////////////222222222222222222222222





// // RegisteredUsers Component (CSS Removed)
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import './styles.css';

// const RegisteredUsers = () => {
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") navigate("/login");
//     const stored = JSON.parse(localStorage.getItem("users")) || [];
//     setUsers(stored);
//   }, [navigate]);

//   const handleDelete = (email) => {
//     const updated = users.filter((u) => u.email !== email);
//     setUsers(updated);
//     localStorage.setItem("users", JSON.stringify(updated));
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

//       <div className="container">
//         <h2>Registered Users</h2>
//         {users.length === 0 ? (
//           <p className="no-users">No users found.</p>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Mobile</th>
//                 <th>Role</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u, i) => (
//                 <tr key={i}>
//                   <td>{u.name}</td>
//                   <td>{u.email}</td>
//                   <td>{u.mobile}</td>
//                   <td>{u.role}</td>
//                   <td>
//                     <button 
//                       className="btn-delete action-btn" 
//                       onClick={() => handleDelete(u.email)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RegisteredUsers;



// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaUser, FaTrash, FaUserCheck } from "react-icons/fa";

// const RegisteredUsers = () => {
//   const [users, setUsers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") navigate("/login");
//     const stored = JSON.parse(localStorage.getItem("users")) || [];
//     setUsers(stored);
//   }, [navigate]);

//   const handleDelete = (email) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       const updated = users.filter((u) => u.email !== email);
//       setUsers(updated);
//       localStorage.setItem("users", JSON.stringify(updated));
//     }
//   };

//   const styles = {
//     container: {
//       padding: '24px',
//       maxWidth: '1200px',
//       margin: '0 auto',
//       fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
//       background: '#f8fafc',
//       minHeight: '100vh'
//     },
//     header: {
//       textAlign: 'center',
//       marginBottom: '32px'
//     },
//     title: {
//       fontSize: '32px',
//       fontWeight: '800',
//       color: '#111827',
//       marginBottom: '8px',
//       letterSpacing: '-0.025em'
//     },
//     statsCard: {
//       background: '#ffffff',
//       borderRadius: '12px',
//       padding: '20px',
//       marginBottom: '24px',
//       boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '16px'
//     },
//     statsIcon: {
//       width: '48px',
//       height: '48px',
//       background: '#dbeafe',
//       color: '#3b82f6',
//       borderRadius: '12px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '20px'
//     },
//     statsText: {
//       fontSize: '24px',
//       fontWeight: '700',
//       color: '#111827'
//     },
//     tableContainer: {
//       background: '#ffffff',
//       borderRadius: '16px',
//       overflow: 'hidden',
//       boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb'
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse'
//     },
//     thead: {
//       background: '#f9fafb'
//     },
//     th: {
//       padding: '16px 20px',
//       color: '#374151',
//       fontWeight: '600',
//       fontSize: '14px',
//       textAlign: 'left',
//       borderBottom: '1px solid #e5e7eb'
//     },
//     tr: {
//       borderBottom: '1px solid #f3f4f6',
//       transition: 'all 0.2s ease'
//     },
//     td: {
//       padding: '16px 20px',
//       color: '#374151',
//       fontSize: '14px'
//     },
//     roleTag: {
//       padding: '4px 12px',
//       borderRadius: '20px',
//       fontSize: '12px',
//       fontWeight: '600',
//       textTransform: 'uppercase'
//     },
//     adminTag: {
//       background: '#fef3c7',
//       color: '#92400e',
//       border: '1px solid #f59e0b'
//     },
//     userTag: {
//       background: '#d1fae5',
//       color: '#065f46',
//       border: '1px solid #10b981'
//     },
//     deleteBtn: {
//       padding: '8px 16px',
//       background: '#ef4444',
//       color: 'white',
//       border: 'none',
//       borderRadius: '6px',
//       fontSize: '12px',
//       fontWeight: '500',
//       cursor: 'pointer',
//       transition: 'all 0.2s ease',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px'
//     },
//     emptyState: {
//       textAlign: 'center',
//       padding: '64px 32px',
//       color: '#6b7280',
//       background: '#ffffff',
//       borderRadius: '16px',
//       boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.header}>
//         <h1 style={styles.title}>Registered Users</h1>
//       </div>

//       <div style={styles.statsCard}>
//         <div style={styles.statsIcon}>
//           <FaUserCheck />
//         </div>
//         <div>
//           <div style={styles.statsText}>{users.length}</div>
//           <div style={{color: '#6b7280', fontSize: '14px'}}>Total Registered Users</div>
//         </div>
//       </div>
      
//       {users.length === 0 ? (
//         <div style={styles.emptyState}>
//           <div style={{fontSize: '48px', marginBottom: '16px'}}>👥</div>
//           <div style={{fontSize: '18px', fontWeight: '600', marginBottom: '8px'}}>No users found</div>
//           <p>Users will appear here when they register for the system.</p>
//         </div>
//       ) : (
//         <div style={styles.tableContainer}>
//           <table style={styles.table}>
//             <thead style={styles.thead}>
//               <tr>
//                 <th style={styles.th}>Name</th>
//                 <th style={styles.th}>Email</th>
//                 <th style={styles.th}>Mobile</th>
//                 <th style={styles.th}>Role</th>
//                 <th style={styles.th}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u, i) => (
//                 <tr 
//                   key={i}
//                   style={styles.tr}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.background = '#f9fafb';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.background = 'transparent';
//                   }}
//                 >
//                   <td style={styles.td}>
//                     <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
//                       <div style={{
//                         width: '32px',
//                         height: '32px',
//                         background: '#f3f4f6',
//                         borderRadius: '50%',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         fontSize: '14px',
//                         fontWeight: '600',
//                         color: '#6b7280'
//                       }}>
//                         {u.name?.charAt(0)?.toUpperCase() || 'U'}
//                       </div>
//                       {u.name}
//                     </div>
//                   </td>
//                   <td style={styles.td}>{u.email}</td>
//                   <td style={styles.td}>{u.mobile}</td>
//                   <td style={styles.td}>
//                     <span style={{
//                       ...styles.roleTag,
//                       ...(u.role === 'Admin' ? styles.adminTag : styles.userTag)
//                     }}>
//                       {u.role}
//                     </span>
//                   </td>
//                   <td style={styles.td}>
//                     <button
//                       style={styles.deleteBtn}
//                       onClick={() => handleDelete(u.email)}
//                       onMouseEnter={(e) => {
//                         e.target.style.background = '#dc2626';
//                         e.target.style.transform = 'translateY(-1px)';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.background = '#ef4444';
//                         e.target.style.transform = 'translateY(0)';
//                       }}
//                     >
//                       <FaTrash /> Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RegisteredUsers;
























import React, { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  FaUser, 
  FaTrash, 
  FaUserCheck,
  FaHome,
  FaPlus,
  FaClipboardList,
  FaBell,
  FaInbox,
  FaUsers,
  FaChevronRight,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUserCircle,
  FaSun,
  FaMoon,
  FaCog,
  FaCheckCircle,
  FaClock
} from "react-icons/fa";

const RegisteredUsers = () => {
  const [users, setUsers] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    completedTasks: 0,
    todayTasks: 0
  });
  const navigate = useNavigate();
  const profileMenuRef = useRef(null);

  useEffect(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (!loggedInUser || loggedInUser.role !== "Admin") {
        navigate("/login");
        return;
      }
      setUser(loggedInUser);
      
      const stored = JSON.parse(localStorage.getItem("users")) || [];
      setUsers(stored);

      // Load stats for sidebar
      const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const completedTasks = allTasks.filter((task) => task.status === "Completed").length;
      const today = new Date().toISOString().split('T')[0];
      const todayTasks = allTasks.filter((task) => {
        if (task.dueDate) {
          const taskDate = new Date(task.dueDate).toISOString().split('T')[0];
          return taskDate === today;
        }
        return false;
      }).length;

      setStats({ completedTasks, todayTasks });
    } catch (error) {
      console.error("Error loading user data:", error);
      navigate("/login");
    }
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

  const handleDelete = (email) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updated = users.filter((u) => u.email !== email);
      setUsers(updated);
      localStorage.setItem("users", JSON.stringify(updated));
    }
  };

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

  if (!user) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: isDarkMode ? '#0F172A' : '#F8FAFC',
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: isDarkMode ? '#F1F5F9' : '#1E293B'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: isDarkMode ? '#0F172A' : '#F8FAFC',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
      `}</style>

      {/* Sidebar Toggle Button */}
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

      {/* Sidebar Navigation */}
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
        {/* Logo Section */}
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

        {/* Navigation Links */}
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
          
          <Link to="/" className="sidebar-item">
            <FaHome size={18} />
            <span>Dashboard</span>
          </Link>

          <Link to="/assign-tasks" className="sidebar-item">
            <FaPlus size={18} />
            <span>Assign Tasks</span>
          </Link>

          <Link to="/view-tasks" className="sidebar-item">
            <FaClipboardList size={18} />
            <span>All Tasks</span>
          </Link>

          <Link to="/send-alerts" className="sidebar-item">
            <FaBell size={18} />
            <span>Send Alerts</span>
          </Link>

          <Link to="/receive-alerts" className="sidebar-item">
            <FaInbox size={18} />
            <span>Receive Alerts</span>
          </Link>

          <Link to="/registered-users" className="sidebar-item active">
            <FaUsers size={18} />
            <span>Manage Users</span>
          </Link>

          {/* Quick Stats Section */}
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

        {/* User Profile Section */}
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
                overflow: 'hidden',
                zIndex: 1002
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

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        marginLeft: sidebarCollapsed ? '0px' : '280px',
        transition: 'margin-left 0.3s ease',
        padding: '24px',
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
          : 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '800',
            color: isDarkMode ? '#F1F5F9' : '#111827',
            marginBottom: '8px',
            letterSpacing: '-0.025em'
          }}>
            Registered Users
          </h1>
        </div>

        <div style={{
          background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px',
          boxShadow: isDarkMode 
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
            : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`,
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: '#dbeafe',
            color: '#3b82f6',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px'
          }}>
            <FaUserCheck />
          </div>
          <div>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: isDarkMode ? '#F1F5F9' : '#111827'
            }}>
              {users.length}
            </div>
            <div style={{
              color: isDarkMode ? '#94A3B8' : '#6b7280',
              fontSize: '14px'
            }}>
              Total Registered Users
            </div>
          </div>
        </div>
        
        {users.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '64px 32px',
            color: isDarkMode ? '#94A3B8' : '#6b7280',
            background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : '#ffffff',
            borderRadius: '16px',
            boxShadow: isDarkMode 
              ? '0 1px 3px 0 rgba(0, 0, 0, 0.3)' 
              : '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
          }}>
            <div style={{fontSize: '48px', marginBottom: '16px'}}>👥</div>
            <div style={{fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: isDarkMode ? '#F1F5F9' : '#1E293B'}}>No users found</div>
            <p>Users will appear here when they register for the system.</p>
          </div>
        ) : (
          <div style={{
            background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: isDarkMode 
              ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' 
              : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.15)'}`
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead style={{
                background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : '#f9fafb'
              }}>
                <tr>
                  <th style={{
                    padding: '16px 20px',
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontWeight: '600',
                    fontSize: '14px',
                    textAlign: 'left',
                    borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
                  }}>Name</th>
                  <th style={{
                    padding: '16px 20px',
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontWeight: '600',
                    fontSize: '14px',
                    textAlign: 'left',
                    borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
                  }}>Email</th>
                  <th style={{
                    padding: '16px 20px',
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontWeight: '600',
                    fontSize: '14px',
                    textAlign: 'left',
                    borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
                  }}>Mobile</th>
                  <th style={{
                    padding: '16px 20px',
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontWeight: '600',
                    fontSize: '14px',
                    textAlign: 'left',
                    borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
                  }}>Role</th>
                  <th style={{
                    padding: '16px 20px',
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontWeight: '600',
                    fontSize: '14px',
                    textAlign: 'left',
                    borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#e5e7eb'}`
                  }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr 
                    key={i}
                    style={{
                      borderBottom: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.05)' : '#f3f4f6'}`,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.05)' : '#f9fafb';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <td style={{
                      padding: '16px 20px',
                      color: isDarkMode ? '#E2E8F0' : '#374151',
                      fontSize: '14px'
                    }}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          background: isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#f3f4f6',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: '600',
                          color: isDarkMode ? '#94A3B8' : '#6b7280'
                        }}>
                          {u.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        {u.name}
                      </div>
                    </td>
                    <td style={{
                      padding: '16px 20px',
                      color: isDarkMode ? '#E2E8F0' : '#374151',
                      fontSize: '14px'
                    }}>{u.email}</td>
                    <td style={{
                      padding: '16px 20px',
                      color: isDarkMode ? '#E2E8F0' : '#374151',
                      fontSize: '14px'
                    }}>{u.mobile}</td>
                    <td style={{
                      padding: '16px 20px',
                      color: isDarkMode ? '#E2E8F0' : '#374151',
                      fontSize: '14px'
                    }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        ...(u.role === 'Admin' 
                          ? {
                              background: '#fef3c7',
                              color: '#92400e',
                              border: '1px solid #f59e0b'
                            }
                          : {
                              background: '#d1fae5',
                              color: '#065f46',
                              border: '1px solid #10b981'
                            }
                        )
                      }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{
                      padding: '16px 20px',
                      color: isDarkMode ? '#E2E8F0' : '#374151',
                      fontSize: '14px'
                    }}>
                      <button
                        style={{
                          padding: '8px 16px',
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        onClick={() => handleDelete(u.email)}
                        onMouseEnter={(e) => {
                          e.target.style.background = '#dc2626';
                          e.target.style.transform = 'translateY(-1px)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = '#ef4444';
                          e.target.style.transform = 'translateY(0)';
                        }}
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default RegisteredUsers;