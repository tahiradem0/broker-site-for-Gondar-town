import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/auth.css';

const SignUp = () => {
    const [formData, setFormData] = useState({
        fullName: '',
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
        console.log('Sign Up Data:', formData);
        alert('መለያ ተፈጥሯል! ሁኔታ፡ በመጠባበቅ ላይ። በቅርቡ እንደውልልዎታለን።');
        navigate('/login');
    };

    return (
        <div className="auth-container">
            <h2>ይመዝገቡ</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="fullName"
                    placeholder="ሙሉ ስም"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />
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
                <button type="submit">ይመዝገቡ</button>
            </form>
            <p>መለያ አለዎት? <Link to="/login">ይግቡ</Link></p>
        </div>
    );
};

export default SignUp;
