import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ChevronLeft } from 'lucide-react';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import { BASE_URL } from '../config';

function Login() {
    const navigate = useNavigate();
    const { setIsLogin, setUser, setToken } = useContext(AppContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        try {
            const response = await axios.post(`${BASE_URL}/api/auth/login`, {
                email: formData.get('email'),
                password: formData.get('password')
            }, {
                withCredentials: true
            });

            console.log(response.data.user.token);

            // Save to Context
            setIsLogin(true);
            setUser(response.data.user);
            setToken(response.data.user.token);

            // Persistence: Save to LocalStorage
            localStorage.setItem('token', response.data.user.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            e.target.reset();
            navigate('/home');
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="auth-container">
            <button className="back-button" onClick={() => navigate('/home')}>
                <ChevronLeft size={24} />
            </button>

            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <div className="logo-icon-bg">
                            <LogIn size={20} color="white" />
                        </div>
                        <h2>Welcome Back</h2>
                    </div>
                    <p>Login to continue your musical journey</p>
                </div>

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="input-group">
                        <Mail className="input-icon" size={18} />
                        <input type="email" placeholder="Email Address" name='email' className="input-field" required />
                    </div>

                    <div className="input-group">
                        <Lock className="input-icon" size={18} />
                        <input type="password" placeholder="Password" name='password' className="input-field" required />
                    </div>

                    <button type="submit" className="btn-primary-large w-full h-12">
                        Login
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <span onClick={() => navigate('/register')}>Sign Up</span></p>
                </div>
            </div>
        </div>
    );
}

export default Login;