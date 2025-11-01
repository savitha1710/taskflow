


// // ReceiveAlerts Component
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaBell, FaUser, FaClock } from "react-icons/fa";

// const ReceiveAlerts = () => {
//   const navigate = useNavigate();
//   const [alerts, setAlerts] = useState([]);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!user || user.role !== "Admin") navigate("/login");
//     const data = JSON.parse(localStorage.getItem("alerts")) || [];
//     setAlerts(data);
//   }, [navigate]);

//   const styles = {
//     container: {
//       padding: '24px',
//       maxWidth: '1000px',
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
//     alertsContainer: {
//       background: '#ffffff',
//       borderRadius: '16px',
//       padding: '32px',
//       boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb'
//     },
//     alertCard: {
//       background: '#ffffff',
//       borderRadius: '12px',
//       padding: '20px',
//       margin: '16px 0',
//       boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb',
//       borderLeft: '4px solid #3b82f6',
//       transition: 'all 0.2s ease'
//     },
//     alertHeader: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '12px',
//       marginBottom: '12px'
//     },
//     alertIcon: {
//       width: '40px',
//       height: '40px',
//       background: '#dbeafe',
//       color: '#3b82f6',
//       borderRadius: '10px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '16px'
//     },
//     alertSender: {
//       fontSize: '16px',
//       fontWeight: '600',
//       color: '#111827'
//     },
//     alertMessage: {
//       color: '#374151',
//       fontSize: '14px',
//       lineHeight: '1.5',
//       margin: '12px 0'
//     },
//     alertTime: {
//       color: '#6b7280',
//       fontSize: '12px',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '4px'
//     },
//     emptyState: {
//       textAlign: 'center',
//       padding: '64px 32px',
//       color: '#6b7280'
//     },
//     emptyIcon: {
//       fontSize: '48px',
//       marginBottom: '16px'
//     },
//     emptyText: {
//       fontSize: '18px',
//       fontWeight: '600',
//       marginBottom: '8px'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.header}>
//         <h1 style={styles.title}>Received Alerts</h1>
//       </div>
      
//       <div style={styles.alertsContainer}>
//         {alerts.length === 0 ? (
//           <div style={styles.emptyState}>
//             <div style={styles.emptyIcon}>🔔</div>
//             <div style={styles.emptyText}>No alerts yet</div>
//             <p>When team members send alerts, they will appear here.</p>
//           </div>
//         ) : (
//           alerts.map((alert, index) => (
//             <div 
//               key={index}
//               style={styles.alertCard}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = 'translateY(-1px)';
//                 e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = 'translateY(0)';
//                 e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)';
//               }}
//             >
//               <div style={styles.alertHeader}>
//                 <div style={styles.alertIcon}>
//                   <FaBell />
//                 </div>
//                 <div style={styles.alertSender}>{alert.sender}</div>
//               </div>
//               <div style={styles.alertMessage}>{alert.message}</div>
//               <div style={styles.alertTime}>
//                 <FaClock />
//                 {alert.timestamp}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReceiveAlerts;

















////////////////////////////////////////

















// // ReceiveAlerts Component - Updated to work for both Admin and Users
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaBell, FaUser, FaClock, FaArrowLeft } from "react-icons/fa";

// const ReceiveAlerts = () => {
//   const navigate = useNavigate();
//   const [alerts, setAlerts] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//       return;
//     }
    
//     setUser(loggedInUser);
    
//     // Get all alerts from localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    
//     // Filter alerts based on user role
//     let userAlerts = [];
//     if (loggedInUser.role === "Admin") {
//       // Admin sees all alerts
//       userAlerts = allAlerts;
//     } else {
//       // Regular users see alerts sent to them or sent to "All Users"
//       userAlerts = allAlerts.filter(
//         alert => 
//           alert.recipient === loggedInUser.email || 
//           alert.recipient === "All Users" ||
//           alert.assignedTo === loggedInUser.email
//       );
//     }
    
//     // Sort by timestamp (newest first)
//     userAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
//     setAlerts(userAlerts);
//   }, [navigate]);

//   const markAsRead = (index) => {
//     const updatedAlerts = [...alerts];
//     updatedAlerts[index].isRead = true;
//     setAlerts(updatedAlerts);
    
//     // Update in localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     const alertToUpdate = allAlerts.find(
//       a => a.timestamp === updatedAlerts[index].timestamp && a.message === updatedAlerts[index].message
//     );
//     if (alertToUpdate) {
//       alertToUpdate.isRead = true;
//       localStorage.setItem("alerts", JSON.stringify(allAlerts));
//     }
//   };

//   const deleteAlert = (index) => {
//     const alertToDelete = alerts[index];
//     const updatedAlerts = alerts.filter((_, i) => i !== index);
//     setAlerts(updatedAlerts);
    
//     // Update in localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     const filteredAlerts = allAlerts.filter(
//       a => !(a.timestamp === alertToDelete.timestamp && a.message === alertToDelete.message)
//     );
//     localStorage.setItem("alerts", JSON.stringify(filteredAlerts));
//   };

//   const clearAllAlerts = () => {
//     if (window.confirm("Are you sure you want to clear all alerts?")) {
//       setAlerts([]);
      
//       if (user?.role === "Admin") {
//         // Admin clears all alerts
//         localStorage.setItem("alerts", JSON.stringify([]));
//       } else {
//         // Users only clear their own alerts
//         const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//         const remainingAlerts = allAlerts.filter(
//           alert => 
//             alert.recipient !== user.email && 
//             alert.recipient !== "All Users" &&
//             alert.assignedTo !== user.email
//         );
//         localStorage.setItem("alerts", JSON.stringify(remainingAlerts));
//       }
//     }
//   };

//   const styles = {
//     container: {
//       padding: '24px',
//       maxWidth: '1200px',
//       margin: '0 auto',
//       fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
//       background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
//       minHeight: '100vh'
//     },
//     header: {
//       marginBottom: '32px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexWrap: 'wrap',
//       gap: '16px'
//     },
//     headerLeft: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '16px'
//     },
//     backButton: {
//       background: '#3B82F6',
//       color: 'white',
//       border: 'none',
//       borderRadius: '8px',
//       padding: '10px 16px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       fontSize: '14px',
//       fontWeight: '500',
//       transition: 'all 0.2s ease'
//     },
//     title: {
//       fontSize: '32px',
//       fontWeight: '800',
//       color: '#111827',
//       margin: 0,
//       letterSpacing: '-0.025em'
//     },
//     subtitle: {
//       fontSize: '14px',
//       color: '#6B7280',
//       marginTop: '4px'
//     },
//     actionButtons: {
//       display: 'flex',
//       gap: '12px',
//       flexWrap: 'wrap'
//     },
//     clearButton: {
//       background: '#EF4444',
//       color: 'white',
//       border: 'none',
//       borderRadius: '8px',
//       padding: '10px 20px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       fontWeight: '600',
//       transition: 'all 0.2s ease'
//     },
//     statsBar: {
//       display: 'flex',
//       gap: '16px',
//       marginBottom: '24px',
//       flexWrap: 'wrap'
//     },
//     statCard: {
//       background: 'white',
//       borderRadius: '12px',
//       padding: '16px 24px',
//       flex: 1,
//       minWidth: '200px',
//       boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
//       border: '1px solid #E5E7EB'
//     },
//     statLabel: {
//       fontSize: '12px',
//       color: '#6B7280',
//       fontWeight: '600',
//       textTransform: 'uppercase',
//       letterSpacing: '0.05em',
//       marginBottom: '8px'
//     },
//     statValue: {
//       fontSize: '28px',
//       fontWeight: '700',
//       color: '#111827'
//     },
//     alertsContainer: {
//       background: '#ffffff',
//       borderRadius: '16px',
//       padding: '32px',
//       boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb'
//     },
//     alertCard: {
//       background: '#ffffff',
//       borderRadius: '12px',
//       padding: '20px',
//       margin: '16px 0',
//       boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
//       border: '1px solid #e5e7eb',
//       borderLeft: '4px solid #3b82f6',
//       transition: 'all 0.2s ease',
//       position: 'relative'
//     },
//     unreadCard: {
//       background: '#F0F9FF',
//       borderLeft: '4px solid #F59E0B'
//     },
//     alertHeader: {
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//       marginBottom: '12px'
//     },
//     alertHeaderLeft: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '12px'
//     },
//     alertIcon: {
//       width: '40px',
//       height: '40px',
//       background: '#dbeafe',
//       color: '#3b82f6',
//       borderRadius: '10px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '16px'
//     },
//     alertSender: {
//       fontSize: '16px',
//       fontWeight: '600',
//       color: '#111827'
//     },
//     unreadBadge: {
//       background: '#F59E0B',
//       color: 'white',
//       fontSize: '10px',
//       fontWeight: '700',
//       padding: '4px 8px',
//       borderRadius: '12px',
//       textTransform: 'uppercase',
//       letterSpacing: '0.05em',
//       marginLeft: '8px'
//     },
//     alertActions: {
//       display: 'flex',
//       gap: '8px'
//     },
//     actionBtn: {
//       background: 'transparent',
//       border: '1px solid #E5E7EB',
//       borderRadius: '6px',
//       padding: '6px 12px',
//       cursor: 'pointer',
//       fontSize: '12px',
//       fontWeight: '500',
//       color: '#6B7280',
//       transition: 'all 0.2s ease'
//     },
//     alertMessage: {
//       color: '#374151',
//       fontSize: '14px',
//       lineHeight: '1.5',
//       margin: '12px 0'
//     },
//     alertFooter: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginTop: '12px',
//       flexWrap: 'wrap',
//       gap: '12px'
//     },
//     alertTime: {
//       color: '#6b7280',
//       fontSize: '12px',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '4px'
//     },
//     recipientTag: {
//       background: '#F3F4F6',
//       color: '#4B5563',
//       padding: '4px 12px',
//       borderRadius: '12px',
//       fontSize: '12px',
//       fontWeight: '500',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '4px'
//     },
//     emptyState: {
//       textAlign: 'center',
//       padding: '64px 32px',
//       color: '#6b7280'
//     },
//     emptyIcon: {
//       fontSize: '48px',
//       marginBottom: '16px'
//     },
//     emptyText: {
//       fontSize: '18px',
//       fontWeight: '600',
//       marginBottom: '8px'
//     }
//   };

//   const unreadCount = alerts.filter(alert => !alert.isRead).length;

//   return (
//     <div style={styles.container}>
//       <div style={styles.header}>
//         <div style={styles.headerLeft}>
//           <button 
//             style={styles.backButton}
//             onClick={() => navigate('/')}
//             onMouseEnter={(e) => {
//               e.target.style.background = '#2563EB';
//               e.target.style.transform = 'translateX(-2px)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.background = '#3B82F6';
//               e.target.style.transform = 'translateX(0)';
//             }}
//           >
//             <FaArrowLeft /> Back
//           </button>
//           <div>
//             <h1 style={styles.title}>
//               {user?.role === "Admin" ? "All Alerts" : "My Alerts"}
//             </h1>
//             <p style={styles.subtitle}>
//               {user?.role === "Admin" 
//                 ? "View all alerts sent in the system" 
//                 : "Alerts and notifications sent to you"}
//             </p>
//           </div>
//         </div>
        
//         {alerts.length > 0 && (
//           <div style={styles.actionButtons}>
//             <button 
//               style={styles.clearButton}
//               onClick={clearAllAlerts}
//               onMouseEnter={(e) => {
//                 e.target.style.background = '#DC2626';
//                 e.target.style.transform = 'translateY(-2px)';
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.background = '#EF4444';
//                 e.target.style.transform = 'translateY(0)';
//               }}
//             >
//               Clear All
//             </button>
//           </div>
//         )}
//       </div>

//       {alerts.length > 0 && (
//         <div style={styles.statsBar}>
//           <div style={styles.statCard}>
//             <div style={styles.statLabel}>Total Alerts</div>
//             <div style={styles.statValue}>{alerts.length}</div>
//           </div>
//           <div style={styles.statCard}>
//             <div style={styles.statLabel}>Unread</div>
//             <div style={{...styles.statValue, color: '#F59E0B'}}>{unreadCount}</div>
//           </div>
//           <div style={styles.statCard}>
//             <div style={styles.statLabel}>Read</div>
//             <div style={{...styles.statValue, color: '#10B981'}}>{alerts.length - unreadCount}</div>
//           </div>
//         </div>
//       )}
      
//       <div style={styles.alertsContainer}>
//         {alerts.length === 0 ? (
//           <div style={styles.emptyState}>
//             <div style={styles.emptyIcon}>🔔</div>
//             <div style={styles.emptyText}>No alerts yet</div>
//             <p>When alerts are sent to you, they will appear here.</p>
//           </div>
//         ) : (
//           alerts.map((alert, index) => (
//             <div 
//               key={index}
//               style={{
//                 ...styles.alertCard,
//                 ...(alert.isRead ? {} : styles.unreadCard)
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = 'translateY(-1px)';
//                 e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = 'translateY(0)';
//                 e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)';
//               }}
//             >
//               <div style={styles.alertHeader}>
//                 <div style={styles.alertHeaderLeft}>
//                   <div style={styles.alertIcon}>
//                     <FaBell />
//                   </div>
//                   <div>
//                     <div style={styles.alertSender}>
//                       {alert.sender || alert.senderName || "System"}
//                       {!alert.isRead && (
//                         <span style={styles.unreadBadge}>New</span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <div style={styles.alertActions}>
//                   {!alert.isRead && (
//                     <button
//                       style={styles.actionBtn}
//                       onClick={() => markAsRead(index)}
//                       onMouseEnter={(e) => {
//                         e.target.style.background = '#10B981';
//                         e.target.style.color = 'white';
//                         e.target.style.borderColor = '#10B981';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.background = 'transparent';
//                         e.target.style.color = '#6B7280';
//                         e.target.style.borderColor = '#E5E7EB';
//                       }}
//                     >
//                       Mark Read
//                     </button>
//                   )}
//                   <button
//                     style={styles.actionBtn}
//                     onClick={() => deleteAlert(index)}
//                     onMouseEnter={(e) => {
//                       e.target.style.background = '#EF4444';
//                       e.target.style.color = 'white';
//                       e.target.style.borderColor = '#EF4444';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.target.style.background = 'transparent';
//                       e.target.style.color = '#6B7280';
//                       e.target.style.borderColor = '#E5E7EB';
//                     }}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
              
//               <div style={styles.alertMessage}>{alert.message}</div>
              
//               <div style={styles.alertFooter}>
//                 <div style={styles.alertTime}>
//                   <FaClock />
//                   {alert.timestamp}
//                 </div>
//                 {user?.role === "Admin" && alert.recipient && (
//                   <div style={styles.recipientTag}>
//                     <FaUser size={10} />
//                     To: {alert.recipient}
//                   </div>
//                 )}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReceiveAlerts;














// // ReceiveAlerts Component - Fixed for all users with professional design
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaBell, FaUser, FaClock, FaArrowLeft, FaTrash, FaCheckCircle, FaEnvelope, FaFilter } from "react-icons/fa";
// import Sidebar from "./Sidebar";

// const ReceiveAlerts = () => {
//   const navigate = useNavigate();
//   const [alerts, setAlerts] = useState([]);
//   const [user, setUser] = useState(null);
//   const [filter, setFilter] = useState('all'); // all, unread, read

//   useEffect(() => {
//     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
//     if (!loggedInUser) {
//       navigate("/login");
//       return;
//     }
    
//     setUser(loggedInUser);
//     loadAlerts(loggedInUser);
//   }, [navigate]);

//   const loadAlerts = (loggedInUser) => {
//     // Get all alerts from localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    
//     console.log("All alerts:", allAlerts); // Debug
//     console.log("Current user:", loggedInUser); // Debug
    
//     // Filter alerts based on user role
//     let userAlerts = [];
//     if (loggedInUser.role === "Admin") {
//       // Admin sees all alerts
//       userAlerts = allAlerts;
//     } else {
//       // Regular users see alerts sent to them or sent to "All Users"
//       userAlerts = allAlerts.filter(alert => {
//         const recipientMatch = alert.recipient === loggedInUser.email || 
//                               alert.recipient === loggedInUser.username ||
//                               alert.recipient === "All Users";
//         const assignedToMatch = alert.assignedTo === loggedInUser.email || 
//                                alert.assignedTo === loggedInUser.username;
        
//         return recipientMatch || assignedToMatch;
//       });
//     }
    
//     console.log("Filtered alerts for user:", userAlerts); // Debug
    
//     // Sort by timestamp (newest first)
//     userAlerts.sort((a, b) => {
//       const dateA = new Date(a.timestamp || 0);
//       const dateB = new Date(b.timestamp || 0);
//       return dateB - dateA;
//     });
    
//     setAlerts(userAlerts);
//   };

//   const markAsRead = (index) => {
//     const updatedAlerts = [...alerts];
//     updatedAlerts[index].isRead = true;
//     setAlerts(updatedAlerts);
    
//     // Update in localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     const alertToUpdate = allAlerts.find(
//       a => a.timestamp === updatedAlerts[index].timestamp && a.message === updatedAlerts[index].message
//     );
//     if (alertToUpdate) {
//       alertToUpdate.isRead = true;
//       localStorage.setItem("alerts", JSON.stringify(allAlerts));
//     }
//   };

//   const deleteAlert = (index) => {
//     const alertToDelete = alerts[index];
//     const updatedAlerts = alerts.filter((_, i) => i !== index);
//     setAlerts(updatedAlerts);
    
//     // Update in localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     const filteredAlerts = allAlerts.filter(
//       a => !(a.timestamp === alertToDelete.timestamp && a.message === alertToDelete.message)
//     );
//     localStorage.setItem("alerts", JSON.stringify(filteredAlerts));
//   };

//   const clearAllAlerts = () => {
//     if (window.confirm("Are you sure you want to clear all alerts?")) {
//       setAlerts([]);
      
//       if (user?.role === "Admin") {
//         // Admin clears all alerts
//         localStorage.setItem("alerts", JSON.stringify([]));
//       } else {
//         // Users only clear their own alerts
//         const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//         const remainingAlerts = allAlerts.filter(alert => {
//           const recipientMatch = alert.recipient !== user.email && 
//                                 alert.recipient !== user.username &&
//                                 alert.recipient !== "All Users";
//           const assignedToMatch = alert.assignedTo !== user.email && 
//                                  alert.assignedTo !== user.username;
          
//           return recipientMatch && assignedToMatch;
//         });
//         localStorage.setItem("alerts", JSON.stringify(remainingAlerts));
//       }
//     }
//   };

//   const markAllAsRead = () => {
//     const updatedAlerts = alerts.map(alert => ({ ...alert, isRead: true }));
//     setAlerts(updatedAlerts);
    
//     // Update in localStorage
//     const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
//     allAlerts.forEach(alert => {
//       const isUserAlert = user.role === "Admin" || 
//                          alert.recipient === user.email || 
//                          alert.recipient === user.username ||
//                          alert.recipient === "All Users" ||
//                          alert.assignedTo === user.email ||
//                          alert.assignedTo === user.username;
//       if (isUserAlert) {
//         alert.isRead = true;
//       }
//     });
//     localStorage.setItem("alerts", JSON.stringify(allAlerts));
//   };

//   const filteredAlerts = alerts.filter(alert => {
//     if (filter === 'unread') return !alert.isRead;
//     if (filter === 'read') return alert.isRead;
//     return true;
//   });

//   const unreadCount = alerts.filter(alert => !alert.isRead).length;

//   const styles = {
//     container: {
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
//       fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
//     },
//     innerContainer: {
//       maxWidth: '1400px',
//       margin: '0 auto',
//       padding: '24px'
//     },
//     header: {
//       marginBottom: '32px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       flexWrap: 'wrap',
//       gap: '16px'
//     },
//     headerLeft: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '16px',
//       flex: 1
//     },
//     backButton: {
//       background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
//       color: 'white',
//       border: 'none',
//       borderRadius: '10px',
//       padding: '12px 20px',
//       cursor: 'pointer',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       fontSize: '14px',
//       fontWeight: '600',
//       transition: 'all 0.3s ease',
//       boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
//     },
//     titleSection: {
//       flex: 1
//     },
//     title: {
//       fontSize: '32px',
//       fontWeight: '800',
//       color: '#111827',
//       margin: '0 0 4px 0',
//       letterSpacing: '-0.025em',
//       background: 'linear-gradient(135deg, #1E293B, #475569)',
//       WebkitBackgroundClip: 'text',
//       WebkitTextFillColor: 'transparent'
//     },
//     subtitle: {
//       fontSize: '14px',
//       color: '#64748B',
//       margin: 0,
//       fontWeight: '500'
//     },
//     actionButtons: {
//       display: 'flex',
//       gap: '12px',
//       flexWrap: 'wrap'
//     },
//     filterButtons: {
//       display: 'flex',
//       gap: '8px',
//       background: 'white',
//       padding: '4px',
//       borderRadius: '10px',
//       boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
//     },
//     filterButton: {
//       padding: '8px 16px',
//       border: 'none',
//       borderRadius: '8px',
//       cursor: 'pointer',
//       fontSize: '13px',
//       fontWeight: '600',
//       transition: 'all 0.2s ease',
//       background: 'transparent',
//       color: '#64748B'
//     },
//     filterButtonActive: {
//       background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
//       color: 'white',
//       boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
//     },
//     actionBtn: {
//       padding: '10px 20px',
//       border: 'none',
//       borderRadius: '10px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       fontWeight: '600',
//       transition: 'all 0.3s ease',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px'
//     },
//     markReadBtn: {
//       background: 'linear-gradient(135deg, #10B981, #059669)',
//       color: 'white',
//       boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
//     },
//     clearButton: {
//       background: 'linear-gradient(135deg, #EF4444, #DC2626)',
//       color: 'white',
//       boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
//     },
//     statsBar: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//       gap: '16px',
//       marginBottom: '24px'
//     },
//     statCard: {
//       background: 'white',
//       borderRadius: '16px',
//       padding: '20px',
//       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
//       border: '1px solid #E5E7EB',
//       transition: 'all 0.3s ease'
//     },
//     statLabel: {
//       fontSize: '12px',
//       color: '#6B7280',
//       fontWeight: '700',
//       textTransform: 'uppercase',
//       letterSpacing: '0.05em',
//       marginBottom: '8px'
//     },
//     statValue: {
//       fontSize: '32px',
//       fontWeight: '800',
//       color: '#111827',
//       lineHeight: 1
//     },
//     alertsContainer: {
//       background: 'white',
//       borderRadius: '20px',
//       padding: '32px',
//       boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
//       border: '1px solid #E5E7EB'
//     },
//     alertCard: {
//       background: '#FFFFFF',
//       borderRadius: '16px',
//       padding: '24px',
//       margin: '16px 0',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
//       border: '1px solid #E5E7EB',
//       borderLeft: '5px solid #3B82F6',
//       transition: 'all 0.3s ease',
//       position: 'relative'
//     },
//     unreadCard: {
//       background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
//       borderLeft: '5px solid #F59E0B',
//       boxShadow: '0 4px 12px rgba(59, 130, 246, 0.15)'
//     },
//     alertHeader: {
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//       marginBottom: '16px',
//       flexWrap: 'wrap',
//       gap: '12px'
//     },
//     alertHeaderLeft: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '16px',
//       flex: 1
//     },
//     alertIcon: {
//       width: '48px',
//       height: '48px',
//       background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
//       color: '#3B82F6',
//       borderRadius: '12px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '20px',
//       boxShadow: '0 2px 8px rgba(59, 130, 246, 0.2)'
//     },
//     senderInfo: {
//       flex: 1
//     },
//     alertSender: {
//       fontSize: '17px',
//       fontWeight: '700',
//       color: '#111827',
//       marginBottom: '4px'
//     },
//     unreadBadge: {
//       background: 'linear-gradient(135deg, #F59E0B, #D97706)',
//       color: 'white',
//       fontSize: '10px',
//       fontWeight: '700',
//       padding: '4px 10px',
//       borderRadius: '12px',
//       textTransform: 'uppercase',
//       letterSpacing: '0.05em',
//       marginLeft: '8px',
//       display: 'inline-block'
//     },
//     alertActions: {
//       display: 'flex',
//       gap: '8px'
//     },
//     actionButton: {
//       background: 'transparent',
//       border: '2px solid #E5E7EB',
//       borderRadius: '8px',
//       padding: '8px 16px',
//       cursor: 'pointer',
//       fontSize: '13px',
//       fontWeight: '600',
//       color: '#6B7280',
//       transition: 'all 0.2s ease',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px'
//     },
//     alertMessage: {
//       color: '#374151',
//       fontSize: '15px',
//       lineHeight: '1.6',
//       margin: '16px 0',
//       fontWeight: '500'
//     },
//     alertFooter: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginTop: '16px',
//       paddingTop: '16px',
//       borderTop: '1px solid #F3F4F6',
//       flexWrap: 'wrap',
//       gap: '12px'
//     },
//     alertTime: {
//       color: '#9CA3AF',
//       fontSize: '13px',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px',
//       fontWeight: '600'
//     },
//     recipientTag: {
//       background: 'linear-gradient(135deg, #F3F4F6, #E5E7EB)',
//       color: '#4B5563',
//       padding: '6px 14px',
//       borderRadius: '20px',
//       fontSize: '12px',
//       fontWeight: '700',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px'
//     },
//     emptyState: {
//       textAlign: 'center',
//       padding: '80px 32px',
//       color: '#6B7280'
//     },
//     emptyIcon: {
//       fontSize: '64px',
//       marginBottom: '24px',
//       opacity: 0.6
//     },
//     emptyText: {
//       fontSize: '22px',
//       fontWeight: '700',
//       marginBottom: '12px',
//       color: '#374151'
//     },
//     emptySubtext: {
//       fontSize: '15px',
//       color: '#6B7280',
//       lineHeight: '1.6'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.innerContainer}>
//         <div style={styles.header}>
//           <div style={styles.headerLeft}>
//             <button 
//               style={styles.backButton}
//               onClick={() => navigate('/home')}
//               onMouseEnter={(e) => {
//                 e.target.style.transform = 'translateY(-2px)';
//                 e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
//               }}
//               onMouseLeave={(e) => {
//                 e.target.style.transform = 'translateY(0)';
//                 e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
//               }}
//             >
//               <FaArrowLeft /> Back to Dashboard
//             </button>
//             <div style={styles.titleSection}>
//               <h1 style={styles.title}>
//                 {user?.role === "Admin" ? "All Alerts" : "My Alerts"}
//               </h1>
//               <p style={styles.subtitle}>
//                 {user?.role === "Admin" 
//                   ? "View and manage all system alerts" 
//                   : "Stay updated with your notifications"}
//               </p>
//             </div>
//           </div>
          
//           <div style={styles.actionButtons}>
//             <div style={styles.filterButtons}>
//               <button 
//                 style={{
//                   ...styles.filterButton,
//                   ...(filter === 'all' ? styles.filterButtonActive : {})
//                 }}
//                 onClick={() => setFilter('all')}
//               >
//                 All
//               </button>
//               <button 
//                 style={{
//                   ...styles.filterButton,
//                   ...(filter === 'unread' ? styles.filterButtonActive : {})
//                 }}
//                 onClick={() => setFilter('unread')}
//               >
//                 Unread
//               </button>
//               <button 
//                 style={{
//                   ...styles.filterButton,
//                   ...(filter === 'read' ? styles.filterButtonActive : {})
//                 }}
//                 onClick={() => setFilter('read')}
//               >
//                 Read
//               </button>
//             </div>
            
//             {alerts.length > 0 && unreadCount > 0 && (
//               <button 
//                 style={{...styles.actionBtn, ...styles.markReadBtn}}
//                 onClick={markAllAsRead}
//                 onMouseEnter={(e) => {
//                   e.target.style.transform = 'translateY(-2px)';
//                   e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
//                 }}
//               >
//                 <FaCheckCircle /> Mark All Read
//               </button>
//             )}
            
//             {alerts.length > 0 && (
//               <button 
//                 style={{...styles.actionBtn, ...styles.clearButton}}
//                 onClick={clearAllAlerts}
//                 onMouseEnter={(e) => {
//                   e.target.style.transform = 'translateY(-2px)';
//                   e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
//                 }}
//               >
//                 <FaTrash /> Clear All
//               </button>
//             )}
//           </div>
//         </div>

//         {alerts.length > 0 && (
//           <div style={styles.statsBar}>
//             <div style={styles.statCard}>
//               <div style={styles.statLabel}>Total Alerts</div>
//               <div style={styles.statValue}>{alerts.length}</div>
//             </div>
//             <div style={styles.statCard}>
//               <div style={styles.statLabel}>Unread</div>
//               <div style={{...styles.statValue, color: '#F59E0B'}}>{unreadCount}</div>
//             </div>
//             <div style={styles.statCard}>
//               <div style={styles.statLabel}>Read</div>
//               <div style={{...styles.statValue, color: '#10B981'}}>{alerts.length - unreadCount}</div>
//             </div>
//           </div>
//         )}
        
//         <div style={styles.alertsContainer}>
//           {filteredAlerts.length === 0 ? (
//             <div style={styles.emptyState}>
//               <div style={styles.emptyIcon}>
//                 {filter === 'unread' ? '✉️' : filter === 'read' ? '📭' : '🔔'}
//               </div>
//               <div style={styles.emptyText}>
//                 {filter === 'unread' ? 'No unread alerts' : 
//                  filter === 'read' ? 'No read alerts' : 'No alerts yet'}
//               </div>
//               <p style={styles.emptySubtext}>
//                 {filter === 'all' 
//                   ? 'When alerts are sent to you, they will appear here.' 
//                   : `No ${filter} alerts to display.`}
//               </p>
//             </div>
//           ) : (
//             filteredAlerts.map((alert, index) => (
//               <div 
//                 key={index}
//                 style={{
//                   ...styles.alertCard,
//                   ...(alert.isRead ? {} : styles.unreadCard)
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = 'translateY(-2px)';
//                   e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.12)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = 'translateY(0)';
//                   e.currentTarget.style.boxShadow = alert.isRead 
//                     ? '0 2px 8px rgba(0, 0, 0, 0.06)' 
//                     : '0 4px 12px rgba(59, 130, 246, 0.15)';
//                 }}
//               >
//                 <div style={styles.alertHeader}>
//                   <div style={styles.alertHeaderLeft}>
//                     <div style={styles.alertIcon}>
//                       <FaBell />
//                     </div>
//                     <div style={styles.senderInfo}>
//                       <div style={styles.alertSender}>
//                         {alert.sender || alert.senderName || "System"}
//                         {!alert.isRead && (
//                           <span style={styles.unreadBadge}>New</span>
//                         )}
//                       </div>
//                       {user?.role === "Admin" && alert.recipient && (
//                         <div style={{
//                           fontSize: '13px',
//                           color: '#6B7280',
//                           fontWeight: '600'
//                         }}>
//                           To: {alert.recipient}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                   <div style={styles.alertActions}>
//                     {!alert.isRead && (
//                       <button
//                         style={styles.actionButton}
//                         onClick={() => markAsRead(index)}
//                         onMouseEnter={(e) => {
//                           e.target.style.background = 'linear-gradient(135deg, #10B981, #059669)';
//                           e.target.style.color = 'white';
//                           e.target.style.borderColor = '#10B981';
//                         }}
//                         onMouseLeave={(e) => {
//                           e.target.style.background = 'transparent';
//                           e.target.style.color = '#6B7280';
//                           e.target.style.borderColor = '#E5E7EB';
//                         }}
//                       >
//                         <FaCheckCircle /> Read
//                       </button>
//                     )}
//                     <button
//                       style={styles.actionButton}
//                       onClick={() => deleteAlert(index)}
//                       onMouseEnter={(e) => {
//                         e.target.style.background = 'linear-gradient(135deg, #EF4444, #DC2626)';
//                         e.target.style.color = 'white';
//                         e.target.style.borderColor = '#EF4444';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.background = 'transparent';
//                         e.target.style.color = '#6B7280';
//                         e.target.style.borderColor = '#E5E7EB';
//                       }}
//                     >
//                       <FaTrash /> Delete
//                     </button>
//                   </div>
//                 </div>
                
//                 <div style={styles.alertMessage}>{alert.message}</div>
                
//                 <div style={styles.alertFooter}>
//                   <div style={styles.alertTime}>
//                     <FaClock />
//                     {alert.timestamp}
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReceiveAlerts;












import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaUser, FaClock, FaTrash, FaCheckCircle, FaFilter } from "react-icons/fa";
import Sidebar from "./Sidebar";

const ReceiveAlerts = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [user, setUser] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
      return;
    }
    
    setUser(loggedInUser);
    loadAlerts(loggedInUser);
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const loadAlerts = (loggedInUser) => {
    const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    
    let userAlerts = [];
    if (loggedInUser.role === "Admin") {
      userAlerts = allAlerts;
    } else {
      userAlerts = allAlerts.filter(alert => {
        const recipientMatch = alert.recipient === loggedInUser.email || 
                              alert.recipient === loggedInUser.username ||
                              alert.recipient === "All Users";
        const assignedToMatch = alert.assignedTo === loggedInUser.email || 
                               alert.assignedTo === loggedInUser.username;
        
        return recipientMatch || assignedToMatch;
      });
    }
    
    userAlerts.sort((a, b) => {
      const dateA = new Date(a.timestamp || 0);
      const dateB = new Date(b.timestamp || 0);
      return dateB - dateA;
    });
    
    setAlerts(userAlerts);
  };

  const markAsRead = (index) => {
    const updatedAlerts = [...alerts];
    updatedAlerts[index].isRead = true;
    setAlerts(updatedAlerts);
    
    const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    const alertToUpdate = allAlerts.find(
      a => a.timestamp === updatedAlerts[index].timestamp && a.message === updatedAlerts[index].message
    );
    if (alertToUpdate) {
      alertToUpdate.isRead = true;
      localStorage.setItem("alerts", JSON.stringify(allAlerts));
    }
  };

  const deleteAlert = (index) => {
    const alertToDelete = alerts[index];
    const updatedAlerts = alerts.filter((_, i) => i !== index);
    setAlerts(updatedAlerts);
    
    const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    const filteredAlerts = allAlerts.filter(
      a => !(a.timestamp === alertToDelete.timestamp && a.message === alertToDelete.message)
    );
    localStorage.setItem("alerts", JSON.stringify(filteredAlerts));
  };

  const clearAllAlerts = () => {
    if (window.confirm("Are you sure you want to clear all alerts?")) {
      setAlerts([]);
      
      if (user?.role === "Admin") {
        localStorage.setItem("alerts", JSON.stringify([]));
      } else {
        const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
        const remainingAlerts = allAlerts.filter(alert => {
          const recipientMatch = alert.recipient !== user.email && 
                                alert.recipient !== user.username &&
                                alert.recipient !== "All Users";
          const assignedToMatch = alert.assignedTo !== user.email && 
                                 alert.assignedTo !== user.username;
          
          return recipientMatch && assignedToMatch;
        });
        localStorage.setItem("alerts", JSON.stringify(remainingAlerts));
      }
    }
  };

  const markAllAsRead = () => {
    const updatedAlerts = alerts.map(alert => ({ ...alert, isRead: true }));
    setAlerts(updatedAlerts);
    
    const allAlerts = JSON.parse(localStorage.getItem("alerts")) || [];
    allAlerts.forEach(alert => {
      const isUserAlert = user.role === "Admin" || 
                         alert.recipient === user.email || 
                         alert.recipient === user.username ||
                         alert.recipient === "All Users" ||
                         alert.assignedTo === user.email ||
                         alert.assignedTo === user.username;
      if (isUserAlert) {
        alert.isRead = true;
      }
    });
    localStorage.setItem("alerts", JSON.stringify(allAlerts));
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'unread') return !alert.isRead;
    if (filter === 'read') return alert.isRead;
    return true;
  });

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: isDarkMode ? '#0F172A' : '#F8FAFC' }}>
      <Sidebar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      
      <main style={{
        flex: 1,
        marginLeft: '280px',
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
          : 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
        padding: '32px',
        minHeight: '100vh'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{
            marginBottom: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div>
              <h1 style={{
                fontSize: '32px',
                fontWeight: '800',
                color: isDarkMode ? '#F1F5F9' : '#111827',
                margin: '0 0 4px 0',
                letterSpacing: '-0.025em'
              }}>
                {user?.role === "Admin" ? "All Alerts" : "My Alerts"}
              </h1>
              <p style={{
                fontSize: '14px',
                color: isDarkMode ? '#94A3B8' : '#64748B',
                margin: 0,
                fontWeight: '500'
              }}>
                {user?.role === "Admin" 
                  ? "View and manage all system alerts" 
                  : "Stay updated with your notifications"}
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {/* Filter Buttons */}
              <div style={{
                display: 'flex',
                gap: '8px',
                background: isDarkMode ? 'rgba(51, 65, 85, 0.3)' : 'white',
                padding: '4px',
                borderRadius: '10px',
                border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#E5E7EB'}`
              }}>
                {['all', 'unread', 'read'].map((filterType) => (
                  <button 
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    style={{
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: '600',
                      transition: 'all 0.2s ease',
                      background: filter === filterType 
                        ? 'linear-gradient(135deg, #3B82F6, #1D4ED8)' 
                        : 'transparent',
                      color: filter === filterType 
                        ? 'white' 
                        : isDarkMode ? '#94A3B8' : '#64748B',
                      textTransform: 'capitalize'
                    }}
                  >
                    {filterType === 'all' ? 'All' : filterType === 'unread' ? 'Unread' : 'Read'}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              {alerts.length > 0 && unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  style={{
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #10B981, #059669)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                  }}
                >
                  <FaCheckCircle /> Mark All Read
                </button>
              )}
              
              {alerts.length > 0 && (
                <button 
                  onClick={clearAllAlerts}
                  style={{
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
                  }}
                >
                  <FaTrash /> Clear All
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          {alerts.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '24px'
            }}>
              {[
                { label: 'Total Alerts', value: alerts.length, color: '#3B82F6' },
                { label: 'Unread', value: unreadCount, color: '#F59E0B' },
                { label: 'Read', value: alerts.length - unreadCount, color: '#10B981' }
              ].map((stat, idx) => (
                <div 
                  key={idx}
                  style={{
                    background: isDarkMode ? 'rgba(30, 41, 59, 0.6)' : 'white',
                    borderRadius: '16px',
                    padding: '20px',
                    border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#E5E7EB'}`,
                    boxShadow: isDarkMode 
                      ? '0 4px 6px rgba(0, 0, 0, 0.3)' 
                      : '0 4px 6px rgba(0, 0, 0, 0.07)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{
                    fontSize: '12px',
                    color: isDarkMode ? '#94A3B8' : '#6B7280',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '8px'
                  }}>
                    {stat.label}
                  </div>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: '800',
                    color: stat.color,
                    lineHeight: 1
                  }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Alerts Container */}
          <div style={{
            background: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'white',
            borderRadius: '20px',
            padding: '32px',
            border: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#E5E7EB'}`,
            boxShadow: isDarkMode 
              ? '0 10px 25px rgba(0, 0, 0, 0.3)' 
              : '0 10px 25px rgba(0, 0, 0, 0.08)'
          }}>
            {filteredAlerts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 32px' }}>
                <div style={{ fontSize: '64px', marginBottom: '24px', opacity: 0.6 }}>
                  {filter === 'unread' ? '✉️' : filter === 'read' ? '📭' : '🔔'}
                </div>
                <div style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  marginBottom: '12px',
                  color: isDarkMode ? '#F1F5F9' : '#374151'
                }}>
                  {filter === 'unread' ? 'No unread alerts' : 
                   filter === 'read' ? 'No read alerts' : 'No alerts yet'}
                </div>
                <p style={{
                  fontSize: '15px',
                  color: isDarkMode ? '#94A3B8' : '#6B7280',
                  lineHeight: '1.6'
                }}>
                  {filter === 'all' 
                    ? 'When alerts are sent to you, they will appear here.' 
                    : `No ${filter} alerts to display.`}
                </p>
              </div>
            ) : (
              filteredAlerts.map((alert, index) => (
                <div 
                  key={index}
                  style={{
                    background: alert.isRead 
                      ? (isDarkMode ? 'rgba(51, 65, 85, 0.3)' : '#FFFFFF')
                      : (isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)'),
                    borderRadius: '16px',
                    padding: '24px',
                    margin: '16px 0',
                    border: `1px solid ${alert.isRead 
                      ? (isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#E5E7EB')
                      : (isDarkMode ? 'rgba(59, 130, 246, 0.2)' : '#BFDBFE')}`,
                    borderLeft: `5px solid ${alert.isRead ? '#3B82F6' : '#F59E0B'}`,
                    boxShadow: alert.isRead
                      ? (isDarkMode ? '0 2px 8px rgba(0, 0, 0, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.06)')
                      : (isDarkMode ? '0 4px 12px rgba(59, 130, 246, 0.2)' : '0 4px 12px rgba(59, 130, 246, 0.15)'),
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
                        color: '#3B82F6',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        flexShrink: 0
                      }}>
                        <FaBell />
                      </div>
                      <div>
                        <div style={{
                          fontSize: '17px',
                          fontWeight: '700',
                          color: isDarkMode ? '#F1F5F9' : '#111827',
                          marginBottom: '4px'
                        }}>
                          {alert.sender || alert.senderName || "System"}
                          {!alert.isRead && (
                            <span style={{
                              background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                              color: 'white',
                              fontSize: '10px',
                              fontWeight: '700',
                              padding: '4px 10px',
                              borderRadius: '12px',
                              marginLeft: '8px',
                              textTransform: 'uppercase'
                            }}>
                              New
                            </span>
                          )}
                        </div>
                        {user?.role === "Admin" && alert.recipient && (
                          <div style={{
                            fontSize: '13px',
                            color: isDarkMode ? '#94A3B8' : '#6B7280',
                            fontWeight: '600'
                          }}>
                            To: {alert.recipient}
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {!alert.isRead && (
                        <button
                          onClick={() => markAsRead(index)}
                          style={{
                            background: 'transparent',
                            border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#E5E7EB'}`,
                            borderRadius: '8px',
                            padding: '8px 16px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: isDarkMode ? '#94A3B8' : '#6B7280',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'linear-gradient(135deg, #10B981, #059669)';
                            e.target.style.color = 'white';
                            e.target.style.borderColor = '#10B981';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = isDarkMode ? '#94A3B8' : '#6B7280';
                            e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#E5E7EB';
                          }}
                        >
                          <FaCheckCircle /> Read
                        </button>
                      )}
                      <button
                        onClick={() => deleteAlert(index)}
                        style={{
                          background: 'transparent',
                          border: `2px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#E5E7EB'}`,
                          borderRadius: '8px',
                          padding: '8px 16px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: isDarkMode ? '#94A3B8' : '#6B7280',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #EF4444, #DC2626)';
                          e.target.style.color = 'white';
                          e.target.style.borderColor = '#EF4444';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'transparent';
                          e.target.style.color = isDarkMode ? '#94A3B8' : '#6B7280';
                          e.target.style.borderColor = isDarkMode ? 'rgba(148, 163, 184, 0.2)' : '#E5E7EB';
                        }}
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                  
                  <div style={{
                    color: isDarkMode ? '#E2E8F0' : '#374151',
                    fontSize: '15px',
                    lineHeight: '1.6',
                    margin: '16px 0',
                    fontWeight: '500'
                  }}>
                    {alert.message}
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '16px',
                    paddingTop: '16px',
                    borderTop: `1px solid ${isDarkMode ? 'rgba(148, 163, 184, 0.1)' : '#F3F4F6'}`,
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}>
                    <div style={{
                      color: isDarkMode ? '#94A3B8' : '#9CA3AF',
                      fontSize: '13px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: '600'
                    }}>
                      <FaClock />
                      {alert.timestamp}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReceiveAlerts;