// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("User");
//   const navigate = useNavigate();

//   const handleRegister = (e) => {
//     e.preventDefault();
    
//     const newUser = { email, password, role };

//     // Get existing users from localStorage
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // Check if user already exists
//     if (users.some(user => user.email === email)) {
//       alert("User already exists! Please login.");
//       return;
//     }

//     // Save new user
//     users.push(newUser);
//     localStorage.setItem("users", JSON.stringify(users));

//     alert("Registration successful! Please login.");
//     navigate("/login");
//   };

//   return (
//     <div className="auth-container">
//       <h2>Register</h2>
//       <form onSubmit={handleRegister}>
//         <input 
//           type="email" 
//           placeholder="Enter Email" 
//           value={email} 
//           onChange={(e) => setEmail(e.target.value)}
//           required 
//         />
//         <input 
//           type="password" 
//           placeholder="Enter Password" 
//           value={password} 
//           onChange={(e) => setPassword(e.target.value)}
//           required 
//         />
//         <select value={role} onChange={(e) => setRole(e.target.value)}>
//           <option value="User">User</option>
//           <option value="Admin">Admin</option>
//         </select>
//         <button type="submit">Register</button>
//       </form>
//       <p>Already have an account? <span onClick={() => navigate("/login")}>Login</span></p>
//     </div>
//   );
// };

// export default Register;










//////////////////////////////////





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("User");
//   const navigate = useNavigate();

//   const handleRegister = (e) => {
//     e.preventDefault();

//     const newUser = { name, email, mobile, password, role };

//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // Check for existing email
//     if (users.some(user => user.email === email)) {
//       alert("Email already registered. Please login.");
//       return;
//     }

//     users.push(newUser);
//     localStorage.setItem("users", JSON.stringify(users));

//     alert("Registration successful! Please login.");
//     navigate("/login");
//   };

//   return (
//     <div className="auth-container">
//       <h2>Register</h2>
//       <form onSubmit={handleRegister}>
//         <input
//           type="text"
//           placeholder="Enter Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="tel"
//           placeholder="Enter Mobile Number"
//           value={mobile}
//           onChange={(e) => setMobile(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <select value={role} onChange={(e) => setRole(e.target.value)}>
//           <option value="User">User</option>
//           <option value="Admin">Admin</option>
//         </select>
//         <button type="submit">Register</button>
//       </form>
//       <p>
//         Already have an account?{" "}
//         <span onClick={() => navigate("/login")}>Login</span>
//       </p>
//     </div>
//   );
// };

// export default Register;








/////////////////////////////////////














// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("User");
//   const navigate = useNavigate();

//   // const handleRegister = (e) => {
//   //   e.preventDefault();

//   //   const newUser = { name, email, mobile, password, role };

//   //   const users = JSON.parse(localStorage.getItem("users")) || [];
    
//   //   // Check for existing email
//   //   if (users.some(user => user.email === email)) {
//   //     alert("Email already registered. Please login.");
//   //     return;
//   //   }

//   //   users.push(newUser);
//   //   localStorage.setItem("users", JSON.stringify(users));

//   //   alert("Registration successful! Please login.");
//   //   navigate("/login");
//   // };


//   const handleRegister = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("http://localhost:5000/api/auth/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email, mobile, password, role })
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       alert(data.message || "Registration failed");
//       return;
//     }

//     alert("Registration successful! Please login.");
//     navigate("/login");
//   } catch (err) {
//     console.error(err);
//     alert("An error occurred. Please try again.");
//   }
// };

//   // Matching styles with home page and login theme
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
//       maxWidth: '450px',
//       position: 'relative',
//       overflow: 'hidden'
//     },
//     formContainerBefore: {
//       content: '""',
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       height: '1px',
//       background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)'
//     },
//     title: {
//       textAlign: 'center',
//       marginBottom: '30px',
//       color: 'white',
//       fontSize: '32px',
//       fontWeight: '700',
//       textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
//     },
//     form: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '18px'
//     },
//     inputGroup: {
//       position: 'relative'
//     },
//     input: {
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
//       boxSizing: 'border-box'
//     },
//     select: {
//       width: '100%',
//       padding: '16px 20px',
//       border: '1px solid rgba(255, 255, 255, 0.3)',
//       borderRadius: '12px',
//       fontSize: '16px',
//       background: 'rgba(255, 255, 255, 0.1)',
//       backdropFilter: 'blur(10px)',
//       WebkitBackdropFilter: 'blur(10px)',
//       color: 'white',
//       outline: 'none',
//       transition: 'all 0.3s ease',
//       boxSizing: 'border-box',
//       cursor: 'pointer'
//     },
//     option: {
//       background: '#667eea',
//       color: 'white',
//       padding: '10px'
//     },
//     registerBtn: {
//       padding: '16px',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       color: 'white',
//       border: 'none',
//       borderRadius: '12px',
//       fontSize: '16px',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       marginTop: '10px',
//       boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
//       position: 'relative',
//       overflow: 'hidden'
//     },
//     loginText: {
//       textAlign: 'center',
//       marginTop: '25px',
//       color: 'rgba(255, 255, 255, 0.8)',
//       fontSize: '15px'
//     },
//     loginLink: {
//       color: 'white',
//       cursor: 'pointer',
//       textDecoration: 'none',
//       fontWeight: '600',
//       borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
//       paddingBottom: '2px',
//       transition: 'all 0.3s ease'
//     },
//     welcomeText: {
//       textAlign: 'center',
//       marginBottom: '20px',
//       color: 'rgba(255, 255, 255, 0.9)',
//       fontSize: '18px',
//       fontWeight: '300'
//     }
//   };

//   const handleInputFocus = (e) => {
//     e.target.style.borderColor = 'rgba(255, 255, 255, 0.6)';
//     e.target.style.background = 'rgba(255, 255, 255, 0.15)';
//     e.target.style.transform = 'translateY(-2px)';
//     e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
//   };

//   const handleInputBlur = (e) => {
//     e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
//     e.target.style.background = 'rgba(255, 255, 255, 0.1)';
//     e.target.style.transform = 'translateY(0)';
//     e.target.style.boxShadow = 'none';
//   };

//   return (
//     <div style={styles.authContainer}>
//       <div style={styles.formContainer}>
//         <div style={styles.formContainerBefore}></div>
//         <div style={styles.welcomeText}>Create Your Account</div>
//         <h2 style={styles.title}>Register</h2>
//         <form onSubmit={handleRegister} style={styles.form}>
//           <div style={styles.inputGroup}>
//             <input
//               type="text"
//               placeholder="Enter Full Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//               style={styles.input}
//               onFocus={handleInputFocus}
//               onBlur={handleInputBlur}
//             />
//           </div>
          
//           <div style={styles.inputGroup}>
//             <input
//               type="email"
//               placeholder="Enter Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               style={styles.input}
//               onFocus={handleInputFocus}
//               onBlur={handleInputBlur}
//             />
//           </div>
          
//           <div style={styles.inputGroup}>
//             <input
//               type="tel"
//               placeholder="Enter Mobile Number"
//               value={mobile}
//               onChange={(e) => setMobile(e.target.value)}
//               required
//               style={styles.input}
//               onFocus={handleInputFocus}
//               onBlur={handleInputBlur}
//             />
//           </div>
          
//           <div style={styles.inputGroup}>
//             <input
//               type="password"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               style={styles.input}
//               onFocus={handleInputFocus}
//               onBlur={handleInputBlur}
//             />
//           </div>
          
//           <div style={styles.inputGroup}>
//             <select 
//               value={role} 
//               onChange={(e) => setRole(e.target.value)}
//               style={styles.select}
//               onFocus={handleInputFocus}
//               onBlur={handleInputBlur}
//             >
//               <option value="User" style={styles.option}>User</option>
//               <option value="Admin" style={styles.option}>Admin</option>
//             </select>
//           </div>
          
//           <button 
//             type="submit"
//             style={styles.registerBtn}
//             onMouseEnter={(e) => {
//               e.target.style.transform = 'translateY(-2px)';
//               e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.transform = 'translateY(0)';
//               e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
//             }}
//           >
//             Register
//           </button>
//         </form>
        
//         <p style={styles.loginText}>
//           Already have an account? {' '}
//           <span 
//             style={styles.loginLink} 
//             onClick={() => navigate("/login")}
//             onMouseEnter={(e) => {
//               e.target.style.borderBottomColor = 'white';
//               e.target.style.transform = 'translateY(-1px)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.borderBottomColor = 'rgba(255, 255, 255, 0.5)';
//               e.target.style.transform = 'translateY(0)';
//             }}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;









import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const navigate = useNavigate();



const handleRegister = (e) => {
    e.preventDefault();

    const newUser = { name, email, mobile, password, role };

    // Fetch existing users or initialize an empty array
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const userExists = existingUsers.some((user) => user.email === email);
    if (userExists) {
      alert("User already registered with this email!");
      return;
    }

    // Add new user and update localStorage
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Registration successful! Please login.");
    navigate("/login");
  };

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
      maxWidth: '480px',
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
    inputRow: {
      display: 'flex',
      gap: '16px'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      flex: 1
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
    select: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '16px',
      background: 'white',
      color: '#111827',
      outline: 'none',
      transition: 'all 0.2s ease',
      boxSizing: 'border-box',
      cursor: 'pointer'
    },
    inputFocus: {
      borderColor: '#4f46e5',
      boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)'
    },
    registerBtn: {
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
    registerBtnHover: {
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
    loginText: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '14px',
      marginTop: '20px'
    },
    loginLink: {
      color: '#4f46e5',
      textDecoration: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'color 0.2s ease'
    },
    loginLinkHover: {
      color: '#4338ca'
    },
    roleInfo: {
      fontSize: '13px',
      color: '#6b7280',
      marginTop: '4px',
      fontStyle: 'italic'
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
        
        <h2 style={styles.welcomeText}>Create your account</h2>
        
        <form onSubmit={handleRegister} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                ...styles.input,
                ...(focusedInput === 'name' ? styles.inputFocus : {})
              }}
              onFocus={() => setFocusedInput('name')}
              onBlur={() => setFocusedInput(null)}
            />
          </div>
          
          <div style={styles.inputRow}>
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
              <label style={styles.label}>Mobile Number</label>
              <input
                type="tel"
                placeholder="Enter your mobile"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                style={{
                  ...styles.input,
                  ...(focusedInput === 'mobile' ? styles.inputFocus : {})
                }}
                onFocus={() => setFocusedInput('mobile')}
                onBlur={() => setFocusedInput(null)}
              />
            </div>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Create a strong password"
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
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Account Type</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              style={{
                ...styles.select,
                ...(focusedInput === 'role' ? styles.inputFocus : {})
              }}
              onFocus={() => setFocusedInput('role')}
              onBlur={() => setFocusedInput(null)}
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
            <div style={styles.roleInfo}>
              {role === 'Admin' 
                ? 'Full access to manage teams and settings'
                : 'Standard access to tasks and collaboration features'
              }
            </div>
          </div>
          
          <button 
            type="submit"
            style={{
              ...styles.registerBtn,
              ...(isHovering ? styles.registerBtnHover : {})
            }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Create Account
          </button>
        </form>
        
        <div style={styles.divider}>
          <div style={styles.dividerLine}></div>
          <span style={styles.dividerText}>or</span>
        </div>
        
        <p style={styles.loginText}>
          Already have an account?{' '}
          <span 
            style={styles.loginLink}
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.target.style.color = styles.loginLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.color = styles.loginLink.color;
            }}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;