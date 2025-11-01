











import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Get stored users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      // Save logged-in user
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      alert("Login Successful!");

      // Redirect to HomePage
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

//   const handleLogin = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("http://localhost:5000/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       alert(data.message || "Login failed");
//       return;
//     }

//     // Save logged-in user info + JWT
//     localStorage.setItem("loggedInUser", JSON.stringify(data.user));
//     localStorage.setItem("token", data.token);

//     alert("Login Successful!");
//     navigate("/home");
//   } catch (err) {
//     console.error(err);
//     alert("Server error. Please try again.");
//   }
// };


   const styles = {
    authContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px'
    },
    authCard: {
      background: 'white',
      padding: '48px',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      width: '100%',
      maxWidth: '420px',
      border: '1px solid #e5e7eb'
    },
    brandHeader: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    brandIcon: {
      width: '48px',
      height: '48px',
      background: '#4f46e5',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px',
      color: 'white',
      fontSize: '24px',
      fontWeight: '700'
    },
    brandTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#111827',
      margin: '0 0 8px 0'
    },
    brandSubtitle: {
      fontSize: '16px',
      color: '#6b7280',
      margin: 0
    },
    welcomeText: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#111827',
      textAlign: 'center',
      marginBottom: '24px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      background: 'white',
      color: '#111827',
      outline: 'none',
      transition: 'all 0.2s ease',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#4f46e5',
      boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)'
    },
    loginBtn: {
      width: '100%',
      padding: '14px',
      background: '#4f46e5',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      marginTop: '8px'
    },
    loginBtnHover: {
      background: '#4338ca'
    },
    divider: {
      textAlign: 'center',
      margin: '24px 0',
      position: 'relative',
      color: '#9ca3af',
      fontSize: '14px'
    },
    dividerLine: {
      position: 'absolute',
      top: '50%',
      left: 0,
      right: 0,
      height: '1px',
      background: '#e5e7eb',
      zIndex: 1
    },
    dividerText: {
      background: 'white',
      padding: '0 16px',
      position: 'relative',
      zIndex: 2
    },
    registerText: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '14px',
      marginTop: '20px'
    },
    registerLink: {
      color: '#4f46e5',
      textDecoration: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'color 0.2s ease'
    },
    registerLinkHover: {
      color: '#4338ca'
    }
  };

  const [focusedInput, setFocusedInput] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div style={styles.authContainer}>
      <div style={styles.authCard}>
        <div style={styles.brandHeader}>
          <div style={styles.brandIcon}>T</div>
          <h1 style={styles.brandTitle}>TaskFlow Pro</h1>
          <p style={styles.brandSubtitle}>Enterprise Edition</p>
        </div>
        
        <h2 style={styles.welcomeText}>Welcome back</h2>
        
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                ...styles.input,
                ...(focusedInput === 'email' ? styles.inputFocus : {})
              }}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                ...styles.input,
                ...(focusedInput === 'password' ? styles.inputFocus : {})
              }}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
          </div>
          
          <button 
            type="submit"
            style={{
              ...styles.loginBtn,
              ...(isHovering ? styles.loginBtnHover : {})
            }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Sign in
          </button>
        </form>
        
        <div style={styles.divider}>
          <div style={styles.dividerLine}></div>
          <span style={styles.dividerText}>or</span>
        </div>
        
        <p style={styles.registerText}>
          Don't have an account?{' '}
          <span 
            style={styles.registerLink}
            onClick={() => navigate("/register")}
            onMouseEnter={(e) => {
              e.target.style.color = styles.registerLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.color = styles.registerLink.color;
            }}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;