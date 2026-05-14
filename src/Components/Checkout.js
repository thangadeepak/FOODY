import React, { useState } from 'react';
import { useCart } from '../Context/UseContext';
import style from '../style/Checkout.module.css';
import { useNavigate } from 'react-router-dom';

function Checkout() {
    const { cartItems } = useCart();
    const navigate = useNavigate();
    
    const [billingDetails, setBillingDetails] = useState({
        firstName: '', lastName: '', address: '', city: '', postCode: '', country: '', region: ''
    });
    const [errors, setErrors] = useState({});

    const getPrice = (item) => {
        const priceVal = item.num || item.price;
        if (!priceVal) return 0;
        let cleanPrice = priceVal.toString().replace('$', '').replace(',', '');
        return parseFloat(cleanPrice) || 0;
    };

    const subtotal = cartItems.reduce((acc, item) => {
        return acc + (getPrice(item) * (item.quantity || 0));
    }, 0);

    const deliveryCharge = 0.00;
    const totalAmount = subtotal + deliveryCharge;

    const handleInputChange = (e) => {
        setBillingDetails({ ...billingDetails, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: false });
        }
    };

    const handlePlaceOrder = () => {
        const newErrors = {};
        if (!billingDetails.firstName.trim()) newErrors.firstName = true;
        if (!billingDetails.lastName.trim()) newErrors.lastName = true;
        if (!billingDetails.address.trim()) newErrors.address = true;
        if (!billingDetails.city.trim()) newErrors.city = true;
        if (!billingDetails.postCode.trim()) newErrors.postCode = true;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        alert("Order Placed Successfully!");
        navigate('/'); 
    };

    return (
        <div className={style.checkoutWrapper}>
            <div className={style.container}>
                <div className={style.formSide} data-aos="fade-right">
                    <div className={style.sectionBox}>
                        <h3>Billing Details</h3>
                        <div className={style.row}>
                            <div className={style.inputGrp}>
                                <label>First Name*</label>
                                <input type="text" name="firstName" onChange={handleInputChange} placeholder="First Name" className={errors.firstName ? style.errorInput : ''} />
                                {errors.firstName && <span className={style.errorMsg}>First name required</span>}
                            </div>
                            <div className={style.inputGrp}>
                                <label>Last Name*</label>
                                <input type="text" name="lastName" onChange={handleInputChange} placeholder="Last Name" className={errors.lastName ? style.errorInput : ''} />
                                {errors.lastName && <span className={style.errorMsg}>Last name required</span>}
                            </div>
                        </div>
                        <div className={style.inputGrpFull}>
                            <label>Address*</label>
                            <input type="text" name="address" onChange={handleInputChange} placeholder="Address Line 1" className={errors.address ? style.errorInput : ''} />
                            {errors.address && <span className={style.errorMsg}>Address required</span>}
                        </div>
                        <div className={style.row}>
                            <div className={style.inputGrp}>
                                <label>City*</label>
                                <input type="text" name="city" onChange={handleInputChange} placeholder="City" className={errors.city ? style.errorInput : ''} />
                                {errors.city && <span className={style.errorMsg}>City required</span>}
                            </div>
                            <div className={style.inputGrp}>
                                <label>Post Code*</label>
                                <input type="text" name="postCode" onChange={handleInputChange} placeholder="Post Code" className={errors.postCode ? style.errorInput : ''} />
                                {errors.postCode && <span className={style.errorMsg}>Post Code required</span>}
                            </div>
                        </div>
                    </div>

                    <div className={style.sectionBox}>
                        <h3>Payment Method</h3>
                        <div className={style.radioGrp}>
                            <label><input type="radio" name="payment" defaultChecked /> Cash On Delivery</label>
                            <label><input type="radio" name="payment" /> UPI</label>
                            <label><input type="radio" name="payment" /> Bank Transfer</label>
                        </div>
                    </div>
                </div>

                <div className={style.summarySide} data-aos="fade-left">
                    <div className={style.summaryBox}>
                        <h3>Summary</h3>
                        <div className={style.summaryRow}>
                            <span>Sub-Total</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className={style.summaryRow}>
                            <span>Delivery Charges</span>
                            <span>₹{deliveryCharge.toFixed(2)}</span>
                        </div>
                        <div className={`${style.summaryRow} ${style.totalBold}`}>
                            <span>Total Amount</span>
                            <span>₹{totalAmount.toFixed(2)}</span>
                        </div>

                        <div className={style.itemsPreview}>
                            {cartItems.map((item) => (
                                <div key={item.id} className={style.itemMiniCard}>
                                    <img src={item.img} alt={item.text1} />
                                    <div className={style.itemMiniInfo}>
                                        <p>{item.text1 || item.name}</p>
                                        <span>₹{getPrice(item).toFixed(2)} × {item.quantity}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className={style.placeOrderBtn} onClick={handlePlaceOrder}>
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;