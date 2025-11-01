import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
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

const Sidebar = ({ isDarkMode, setIsDarkMode }) => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    completedTasks: 0,
    todayTasks: 0
  });
  const profileMenuRef = useRef(null);

  useEffect(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (!loggedInUser) {
        navigate("/login");
        return;
      }
      setUser(loggedInUser);

      // Load stats
      const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const myTasks = loggedInUser.role === "Admin"
        ? allTasks
        : allTasks.filter((task) => task.assignedTo === loggedInUser.email);

      const completedTasks = myTasks.filter((t) => t.status === "Completed").length;
      const today = new Date().toISOString().split('T')[0];
      const todayTasks = myTasks.filter((t) => {
        if (t.deadline || t.dueDate) {
          const taskDate = new Date(t.deadline || t.dueDate).toISOString().split('T')[0];
          return taskDate === today;
        }
        return false;
      }).length;

      setStats({ completedTasks, todayTasks });
    } catch (error) {
      console.error("Error loading sidebar data:", error);
    }
  }, [navigate]);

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

  const handleLogout = () => {
    try {
      localStorage.removeItem("loggedInUser");
      document.body.classList.remove('dark-theme');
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

  const handleNavigation = (path) => {
    navigate(path);
  };

  const getNavigationItems = () => {
    const baseItems = [
      { path: '/', icon: FaHome, label: 'Dashboard' },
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
        { path: '/view-tasks', icon: FaClipboardList, label: 'My Tasks' },
        { path: '/send-alerts', icon: FaBell, label: 'Send Alerts' },
        { path: '/receive-alerts', icon: FaInbox, label: 'My Alerts' },
      ];
    }
  };

  return (
    <>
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
          cursor: pointer;
        }
        
        .sidebar-item:hover {
          background: ${isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
          color: ${isDarkMode ? '#E2E8F0' : '#1E293B'};
          transform: translateX(4px);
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
          
          {getNavigationItems().map((item, index) => (
            <div
              key={index}
              className="sidebar-item"
              onClick={() => handleNavigation(item.path)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </div>
          ))}

          {/* Quick Stats */}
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
    </>
  );
};

export default Sidebar;