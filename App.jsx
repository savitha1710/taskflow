import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AssignTasks from "./pages/AssignTasks";
import ViewTasks from "./pages/ViewTasks";
import SendAlerts from "./pages/SendAlerts";
import ReceiveAlerts from "./pages/ReceiveAlerts";
import RegisteredUsers from "./pages/RegisteredUsers";
import HomePage from "./pages/HomePage";
import "./app.css";
import Sidebar from "./pages/Sidebar"; 



function App() {
  return (
    <Router>
      <Routes>
        {/* Default Route - Login */}
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<HomePage/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes (After Login) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assign-tasks" element={<AssignTasks />} />
        <Route path="/view-tasks" element={<ViewTasks />} />
        <Route path="/send-alerts" element={<SendAlerts />} />
        <Route path="/receive-alerts" element={<ReceiveAlerts />} />
        <Route path="/registered-users" element={<RegisteredUsers />} />
        <Route path="/Sidebar" element={<Sidebar />} />
      </Routes>
    </Router>
  );
}

const Dashboard = () => (
  <div>
    <h2>Dashboard</h2>
    <nav>
      <a href="/assign-tasks">Assign Tasks</a>
      <a href="/view-tasks">View Tasks</a>
      <a href="/send-alerts">Send Alerts</a>
      <a href="/receive-alerts">Receive Alerts</a>
      <a href="/registered-users">Registered Users</a>
    </nav>
  </div>
);

export default App;
