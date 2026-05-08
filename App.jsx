import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Components ko import karein (Rasta check kar lein agar 'components' folder hai)
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import RegisterStaff from './components/RegisterStaff';
import VerifySuccess from './components/VerifySuccess';
import UserProfile from './components/UserProfile'; // <--- 1. Naya Import add kiya
function App() {
  return (
    <Router>
      <Routes>
        {/* Default Route: Jab koi sirf site khole toh Login dikhe */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/register-staff" element={<RegisterStaff />} />
        <Route path="/verify-success" element={<VerifySuccess />} />
        <Route path="/profile" element={<UserProfile />} />
        {/* Galat URL hone par Login par wapas bhejne ke liye */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;