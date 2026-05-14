import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/UseContext';
import style from '../style/LoginModel.module.css';
import logo from '../img/logo.png';

function LoginModal({ show, handleClose }) {
    const navigate = useNavigate();
    const { loginUser } = useCart();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem('userData'));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            alert("Login Success!");
            loginUser(); // Context-ah true aakkum
            handleClose(); // Popup-ah moodum
        } else {
            alert("Invalid Credentials!");
        }
    };

    if (!show) return null;

    return (
        <div className={style.modalOverlay}>
            <div className={style.loginCard}>
                <button className={style.closeBtn} onClick={handleClose}>&times;</button>
                <div className={style.logoSection}><img src={logo} alt="Logo" /></div>
                <form onSubmit={handleLogin}>
                    <div className={style.inputGroup}>
                        <label>Email Address*</label>
                        <input type="email" required onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Password*</label>
                        <input type="password" required onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div className={style.actionRow}>
                        <button type="submit" className={style.loginBtn}>Login</button>
                        <span className={style.signupLink} onClick={() => { handleClose(); navigate('/Register'); }}>Signup?</span>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LoginModal;