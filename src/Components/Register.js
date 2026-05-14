import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import style from '../style/Register.module.css';
import logo from '../img/logo.png';

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phoneNumber: '',
        address: '', city: '', postCode: '', country: '',
        regionState: '', password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('userData', JSON.stringify(formData));
        alert("Registration Successful!");
        window.location.href = "/";
    };

    return (
        <div className={style.registerWrapper}>
            <div className={style.registerCard} data-aos="zoom-in">
                <div className={style.logoHeader}><img src={logo} alt="Logo" /></div>
                <form onSubmit={handleSubmit} className={style.formGrid}>
                    <div className={style.inputGroup}>
                        <label>First Name*</label>
                        <input type="text" name="firstName" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Last Name*</label><input type="text" name="lastName" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Email*</label>
                        <input type="email" name="email" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Phone*</label>
                        <input type="tel" name="phoneNumber" required onChange={handleChange} />
                    </div>
                    <div className={`${style.inputGroup} ${style.fullWidth}`}>
                        <label>Address*</label>
                        <input type="text" name="address" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>City*</label>
                        <input type="text" name="city" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Post Code*</label>
                        <input type="text" name="postCode" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Country*</label>
                        <input type="text" name="country" required onChange={handleChange} />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Region State*</label>
                        <input type="text" name="regionState" required onChange={handleChange} />
                    </div>
                    <div className={`${style.inputGroup} ${style.fullWidth}`}>
                        <label>Password*</label>
                        <input type="password" name="password" required onChange={handleChange} />
                    </div>
                    <div className={style.actionRow}>
                        <button type="submit" className={style.signupBtn}>Signup</button>
                        <p className={style.haveAccount}>Have an account?</p>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;