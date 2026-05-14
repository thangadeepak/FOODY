import React, { useState, useEffect, useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Register from './Components/Register';
import LoginModal from './Components/LoginModel';
import Product from './Data/Product';
import ProductDetails from './Components/ProductDetails';
import Cart from './Components/Cart';
import Checkout from './Components/Checkout';
import Footer from './Components/Footer';
import { CartProvider, CartContext } from './Context/UseContext';
import Blog from './Components/Blog';

function AppContent() {
  const { showLogin, triggerLoginPopup, closeLoginPopup, isLoggedIn } = useContext(CartContext);
  const [hasShownOnce, setHasShownOnce] = useState(false);

  useEffect(() => {
    if (!isLoggedIn && !hasShownOnce) {
      const timer = setTimeout(() => {
        triggerLoginPopup();
        setHasShownOnce(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isLoggedIn, hasShownOnce, triggerLoginPopup]);

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />

        <LoginModal show={showLogin} handleClose={closeLoginPopup} />

        <Routes>
          <Route element={<Home />} path='/' />
          <Route element={<Product />} path='/Product' />
         <Route element={<Blog/>} path='/Blog'></Route>
          <Route element={<ProductDetails />} path='/ProductDetails' />
          <Route element={<Cart />} path='/Cart' />
          <Route element={<Checkout />} path='/Checkout' />
          <Route element={<Register />} path='/Register' />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: false });
  }, []);

  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;