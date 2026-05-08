import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // URL se check karein ki kya verification success hai
        if (location.search.includes('status=success')) {
            setShowSuccess(true);
        }
    }, [location]);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Apna API port (e.g., 7157 ya 57157) yahan check kar lein
            const res = await axios.post('https://localhost:7157/api/Login/auth', { email, password });
            
            localStorage.setItem('userId', res.data.userId);
            localStorage.setItem('userRole', res.data.user.role);
            localStorage.setItem('userPhoto', res.data.profilePicture);

            if (res.data.user.role === 'Admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/profile');
            }
        } catch (err) {
            alert(err.response?.data || "Login failed");
        }
    };

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="card shadow-lg border-0" style={{ maxWidth: '900px', borderRadius: '15px', overflow: 'hidden' }}>
                <div className="row g-0">
                    <div className="col-md-6 d-none d-md-block bg-primary p-5 text-white text-center d-flex align-items-center">
                        <div>
                            <h2 className="fw-bold">EduNexus CRM</h2>
                            <p className="lead">Manage your institution with ease.</p>
                        </div>
                    </div>
                    <div className="col-md-6 p-5 bg-white">
                        {showSuccess && (
                            <div className="alert alert-success border-0 shadow-sm mb-4" role="alert">
                                Email Verified Successfully! Ab aap login kar sakte hain.
                            </div>
                        )}
                        <h3 className="fw-bold mb-3">Welcome Back</h3>
                        <form onSubmit={handleLogin}>
                            <div className="mb-3">
                                <label className="form-label text-secondary">Email Address</label>
                                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-secondary">Password</label>
                                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            </div>
                            <button className="btn btn-primary w-100 py-2 shadow-sm" type="submit">Sign In</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;