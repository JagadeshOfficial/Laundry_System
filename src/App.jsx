import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import RoleDashboard from './pages/RoleDashboard';
import { ROLES } from './utils/roles';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />

            {/* Secured Role Routes */}
            <Route path="/super-admin" element={<RoleDashboard />} />
            <Route path="/admin" element={<RoleDashboard />} />
            <Route path="/manager" element={<RoleDashboard />} />
            <Route path="/staff" element={<RoleDashboard />} />
            <Route path="/delivery" element={<RoleDashboard />} />
            <Route path="/customer" element={<RoleDashboard />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
