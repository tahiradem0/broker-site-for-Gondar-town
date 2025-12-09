import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/auth.css';

const Login = () => {
    const [formData, setFormData] = useState({
        phone: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        console.log('Login Data:', formData);
        // Mock login logic
        if (formData.phone === 'admin' && formData.password === 'admin') {
            navigate('/admin/dashboard');
        } else {
            navigate('/');
        }
    };

    return (
        <div className="auth-container">
            <h2>ይግቡ</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
                <input
                    type="tel"
                    name="phone"
                    placeholder="ስልክ ቁጥር"
                    value={formData.phone}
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
                <button type="submit">ይግቡ</button>
            </form>
            <p>መለያ የለዎትም? <Link to="/signup">ይመዝገቡ</Link></p>
        </div>
    );
};

export default Login;
