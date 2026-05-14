import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/UseContext';
import style from '../style/Cart.module.css';
import { FaTrashAlt } from 'react-icons/fa';

function Cart() {
    const {
        cartItems,
        removeFromCart,
        addToCart,
        decreaseQty,
        isLoggedIn,
        triggerLoginPopup
    } = useCart();

    const navigate = useNavigate();

    const getPrice = (item) => {
        const priceVal = item.num || item.price;
        if (!priceVal) return 0;
        let cleanPrice = priceVal.toString().replace('$', '').replace(',', '');
        return parseFloat(cleanPrice) || 0;
    };

    const subtotal = cartItems.reduce((acc, item) => {
        return acc + (getPrice(item) * (item.quantity || 0));
    }, 0);

    const handleCheckoutNavigation = () => {
        if (!isLoggedIn) {
            triggerLoginPopup();
        } else {
            navigate('/Checkout');
        }
    };

    return (
        <div className={style.cartWrapper}>
            <div className={style.cartContainer}>
                <div className={style.tableHeader} data-aos="fade-down">
                    <span className={style.colProduct}>Product</span>
                    <span className={style.colPrice}>Price</span>
                    <span className={style.colQty}>Quantity</span>
                    <span className={style.colTotal}>Total</span>
                    <span className={style.colAction}>Action</span>
                </div>

                <div className={style.cartItemsList}>
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <div key={item.id} className={style.cartRow} data-aos="fade-up" data-aos-delay={100}>
                                <div className={style.productCell}>
                                    <div className={style.imgBox}>
                                        <img src={item.img} alt={item.text1} />
                                    </div>
                                    <span className={style.itemName}>{item.text1}</span>
                                </div>

                                <div className={style.priceCell}>
                                    ₹{getPrice(item).toFixed(2)}
                                </div>

                                <div className={style.qtyCell}>
                                    <div className={style.qtyBox}>
                                        <button onClick={() => addToCart(item)}>+</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => decreaseQty(item.id)}>-</button>
                                    </div>
                                </div>

                                <div className={style.totalCell}>
                                    ₹{(getPrice(item) * item.quantity).toFixed(2)}
                                </div>

                                <div className={style.actionCell}>
                                    <button onClick={() => removeFromCart(item.id)} className={style.deleteBtn}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
                                            <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={style.emptyMsg}>Unga cart empty-ah irukku bro!</div>
                    )}
                </div>

                <div className={style.cartFooter} data-aos="fade-up">
                    <button className={style.continueBtn} onClick={() => navigate('/')}>
                        Continue Shopping
                    </button>
                    <div className={style.checkoutAction}>
                        <span className={style.grandTotal}>Total: ₹{subtotal.toFixed(2)}</span>
                        <button className={style.checkoutBtn} onClick={handleCheckoutNavigation}>
                            Check Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;