import React, { useState } from 'react'
import style from '../style/Navbar.module.css'
import tog from '../img/toggler.png'
import icon from '../img/icon.png'
import logo from '../img/logo.png'
import like from '../img/like.png'
import cart from '../img/cart.png'
import { useCart } from "../Context/UseContext"
import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    const { cartItems } = useCart()
    const [isOpen, setIsOpen] = useState(false)
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0)

    const toggleMenu = () => setIsOpen(!isOpen)

    return (
        <header className={style.headerWrapper}>
            <div className={style.topBar}>
                <div className="container-fluid d-flex justify-content-between align-items-center">
                    <div className={style.mobileToggle} onClick={toggleMenu}>
                        <img src={tog} alt="menu" width="22" />
                    </div>

                    <nav className="d-none d-lg-block">
                        <ul className="navbar-nav flex-row gap-4">
                            <li className={style.navItem}><a href="/">Home</a></li>
                            <li className={style.navItem}><a href="#">Category</a></li>
                            <li className={style.navItem}><a href="/Product">Products</a></li>
                            <li className={style.navItem}><a href="/Blog">Blog</a></li>
                        </ul>
                    </nav>

                    <div className={style.contactInfo}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-telephone" viewBox="0 0 16 16">
                            <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
                        </svg>
                        <span>+123 (456) (789)</span>
                    </div>
                </div>
            </div>

            <div className={style.mainBar}>
                <div className="container-fluid">
                    <div className="row align-items-center g-3">
                        <div className="col-6 col-md-3">
                            <img src={logo} alt="logo" className={style.logoImg} />
                        </div>
                        <div className="col-md-6 d-none d-md-block">
                            <div className={style.searchBox}>
                                <input type="text" placeholder="Search for items..." />
                                <div className={style.categoryDropdown}>
                                    <span>All Categories</span>
                                    <span className="ms-2">▼</span>
                                </div>
                                <button className={style.searchBtn}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                                </svg></button>
                            </div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className={style.actionIcons}>
                                <div className={style.iconGroup}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
                                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                                    </svg>
                                    <span className="d-none d-xl-inline">Wishlist</span>
                                </div>
                                <div className={style.iconGroup} onClick={() => navigate('/Cart')}>
                                    <div className="position-relative">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart2" viewBox="0 0 16 16">
                                            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
                                        </svg>
                                        <span className={style.cartBadge}>{totalItems}</span>
                                    </div>
                                    <span className="d-none d-xl-inline">Cart</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`${style.sidebar} ${isOpen ? style.sidebarOpen : ''}`}>
                <div className={style.sidebarHeader}>
                    <img src={logo} alt="logo" width="120" />
                    <button className={style.closeBtn} onClick={toggleMenu}>&times;</button>
                </div>
                <ul className={style.sidebarLinks}>
                    <li><a href="/" onClick={toggleMenu}>Home</a></li>
                    <li><a href="#" onClick={toggleMenu}>Category</a></li>
                    <li><a href="/Product" onClick={toggleMenu}>Products</a></li>
                    <li><a href="/Blog" onClick={toggleMenu}>Blog</a></li>
                </ul>
            </div>

            {isOpen && <div className={style.overlay} onClick={toggleMenu}></div>}
        </header>
    )
}

export default Navbar