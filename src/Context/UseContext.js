import React, { createContext, useState, useContext, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const localData = localStorage.getItem('myCart');
        return localData ? JSON.parse(localData) : [];
    });

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    useEffect(() => {
        localStorage.setItem('myCart', JSON.stringify(cartItems));
    }, [cartItems]);

    const loginUser = () => setIsLoggedIn(true);
    const triggerLoginPopup = () => setShowLogin(true);
    const closeLoginPopup = () => setShowLogin(false);

    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const isExist = prevItems.find((item) => item.id === product.id);
            if (isExist) {
                return prevItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    const decreaseQty = (productId) => {
        setCartItems((prevItems) => {
            return prevItems.map((item) =>
                item.id === productId && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
            );
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    };

    return (
        <CartContext.Provider value={{ 
            cartItems, addToCart, decreaseQty, removeFromCart,
            isLoggedIn, loginUser, showLogin, triggerLoginPopup, closeLoginPopup 
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);