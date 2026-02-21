import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, ChevronLeft, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { BASE_URL } from '../config';

function Register() {
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)
    try {
      const registerApi = await axios.post(`${BASE_URL}/api/auth/register`, {
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
        role: formData.get('role')
      }, {
        withCredentials: true
      })
      console.log(registerApi.data);
      e.target.reset()
      navigate('/login')
    } catch (err) {
      alert(err)
    }
  }

  return (
    <div className="auth-container">
      <button className="back-button" onClick={() => navigate('/home')}>
        <ChevronLeft size={24} />
      </button>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <div className="logo-icon-bg">
              <UserPlus size={20} color="white" />
            </div>
            <h2>Join FreeTify</h2>
          </div>
          <p>Start your journey with millions of tracks</p>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="input-group">
            <User className="input-icon" size={18} />
            <input type="text" placeholder="Username" name='username' className="input-field" required />
          </div>

          <div className="input-group">
            <Mail className="input-icon" size={18} />
            <input type="email" placeholder="Email Address" name='email' className="input-field" required />
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={18} />
            <input type="password" placeholder="Password" name='password' className="input-field" required />
          </div>

          <div className="input-group">
            <ShieldCheck className="input-icon" size={18} />
            <select className="input-field select-field" name='role' required>
              <option value="" disabled selected>Select Role</option>
              <option value="user">Music Lover (User)</option>
              <option value="artist">Creator (Artist)</option>
            </select>
          </div>

          <button type="submit" className="btn-primary-large w-full">
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <span onClick={() => navigate('/login')}>Sign In</span></p>
        </div>
      </div>
    </div>
  );
}

export default Register;