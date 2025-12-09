import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignUp from './pages/user/SignUp';
import Login from './pages/user/Login';
import Home from './pages/user/Home';
import PropertyDetail from './pages/user/PropertyDetail';
import PostProperty from './pages/seller/PostProperty';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/property/:id" element={<PropertyDetail />} />

        {/* Seller Routes */}
        <Route path="/post-property" element={<PostProperty />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
