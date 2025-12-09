import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/auth.css';

const AdminLogin = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Admin Login:', formData);
        if (formData.email === 'admin@test.com' && formData.password === 'admin') {
            navigate('/admin/dashboard');
        } else {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="auth-container">
            <h2>አድሚን መግቢያ</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="ኢሜይል"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="የይለፍ ቃል"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit" style={{ background: '#343a40' }}>ወደ ዳሽቦርድ ይግቡ</button>
            </form>
        </div>
    );
};

export default AdminLogin;
