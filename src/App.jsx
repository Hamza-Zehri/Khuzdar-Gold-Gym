import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useGym } from './context/GymContext';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';

import AddMember from './pages/AddMember';
import Members from './pages/Members';

import Fees from './pages/Fees';

import Expenses from './pages/Expenses';

import Attendance from './pages/Attendance';
import Biometric from './pages/Biometric';
import Login from './pages/Login';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }) => {
  const { user } = useGym();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/" element={<ProtectedRoute><AdminLayout><Dashboard /></AdminLayout></ProtectedRoute>} />
        <Route path="/members" element={<ProtectedRoute><AdminLayout><Members /></AdminLayout></ProtectedRoute>} />
        <Route path="/members/add" element={<ProtectedRoute><AdminLayout><AddMember /></AdminLayout></ProtectedRoute>} />
        <Route path="/fees" element={<ProtectedRoute><AdminLayout><Fees /></AdminLayout></ProtectedRoute>} />
        <Route path="/expenses" element={<ProtectedRoute><AdminLayout><Expenses /></AdminLayout></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute><AdminLayout><Attendance /></AdminLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><AdminLayout><Profile /></AdminLayout></ProtectedRoute>} />

        {/* Biometric Kiosk Route (No Admin Layout) */}
        <Route path="/biometric" element={<Biometric />} />
      </Routes>
    </Router>
  );
}

export default App;
