import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaThLarge, FaList, FaFilter, FaShoppingBag } from 'react-icons/fa';
import lemon from '../img/lemon.png';
import choculate from '../img/choclate.png';
import apple from '../img/apple.png';
import water from '../img/water.png';
import shake from '../img/shake.png';
import style from "../style/Product.module.css";

function Product() {
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('Featured');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const handleProductClick = (product) => {
        const mappedProduct = {
            ...product,
            text1: product.name,
            num: `$${product.price.toFixed(2)}`,
            num1: product.oldPrice,
            text: product.category
        };
        navigate('/ProductDetails', { state: { item: mappedProduct } });
    };

    const initialProducts = [
        { id: 1, category: "Vegetables", name: "Fresh organic villa farm lomon 500gm pack", rating: "(4.5)", star: "⭐⭐⭐⭐⭐", price: 120.25, oldPrice: "$123.25", img: lemon },
        { id: 2, category: "Snacks", name: "Best snakes with hazel nut pack 200gm", rating: "(5.0)", star: "⭐⭐⭐⭐⭐", price: 145.00, oldPrice: "$150.00", img: choculate },
        { id: 3, category: "Fruits", name: "Fresh organic apple 1kg simla marming", rating: "(4.5)", star: "⭐⭐⭐⭐⭐", price: 110.00, oldPrice: "$123.25", img: apple },
        { id: 4, category: "Fruits", name: "Organic fresh venila farm watermelon 5kg", rating: "(3.2)", star: "⭐⭐⭐☆☆", price: 50.30, oldPrice: "$72.60", img: water },
        { id: 5, category: "Snacks", name: "Sweet crunchy nut mix 250gm pack", rating: "(5.0)", star: "⭐⭐⭐⭐⭐", price: 20.00, oldPrice: "$22.10", img: shake },
        { id: 6, category: "Bakery", name: "Delicious white baked fresh bread", rating: "(5.0)", star: "⭐⭐⭐⭐⭐", price: 25.00, oldPrice: "$30.00", img: water },
        { id: 7, category: "Snacks", name: "Spicy Mexican Nacho Chips 150gm", rating: "(4.2)", star: "⭐⭐⭐⭐☆", price: 35.50, oldPrice: "$40.00", img: choculate },
        { id: 8, category: "Vegetables", name: "Organic Farm Fresh Tomatoes 1kg", rating: "(4.8)", star: "⭐⭐⭐⭐⭐", price: 45.00, oldPrice: "$50.25", img: lemon },
        { id: 9, category: "Fruits", name: "Premium Red Grapes 500gm Box", rating: "(4.6)", star: "⭐⭐⭐⭐⭐", price: 85.00, oldPrice: "$95.00", img: apple },
        { id: 10, category: "Beverages", name: "Natural Spring Mineral Water 1L", rating: "(4.9)", star: "⭐⭐⭐⭐⭐", price: 15.00, oldPrice: "$18.00", img: water },
        { id: 11, category: "Bakery", name: "Whole Wheat Multi-Grain Bread", rating: "(4.3)", star: "⭐⭐⭐⭐☆", price: 30.00, oldPrice: "$35.00", img: shake },
        { id: 12, category: "Snacks", name: "Roasted Almonds Salted 200gm", rating: "(4.7)", star: "⭐⭐⭐⭐⭐", price: 150.00, oldPrice: "$180.00", img: choculate },
        { id: 13, category: "Fruits", name: "Fresh Tropical Papaya Medium", rating: "(4.1)", star: "⭐⭐⭐⭐☆", price: 40.00, oldPrice: "$45.00", img: water },
        { id: 14, category: "Vegetables", name: "Green Crunchy Broccoli 500gm", rating: "(4.5)", star: "⭐⭐⭐⭐⭐", price: 60.00, oldPrice: "$70.00", img: lemon },
        { id: 15, category: "Beverages", name: "Classic Cola Cold Drink 2L", rating: "(4.0)", star: "⭐⭐⭐⭐☆", price: 55.00, oldPrice: "$60.00", img: shake },
        { id: 16, category: "Snacks", name: "Cheese & Onion Potato Crisps", rating: "(4.4)", star: "⭐⭐⭐⭐☆", price: 25.00, oldPrice: "$30.00", img: apple },
        { id: 17, category: "Vegetables", name: "Organic Farm Potatoes 2kg Pack", rating: "(4.6)", star: "⭐⭐⭐⭐⭐", price: 50.00, oldPrice: "$65.00", img: lemon },
        { id: 18, category: "Bakery", name: "Chocolate Chip Cookies Pack of 6", rating: "(4.8)", star: "⭐⭐⭐⭐⭐", price: 45.00, oldPrice: "$55.00", img: choculate },
        { id: 19, category: "Fruits", name: "Sweet Ripe Bananas 1 Dozen", rating: "(4.9)", star: "⭐⭐⭐⭐⭐", price: 35.00, oldPrice: "$40.00", img: water },
        { id: 20, category: "Beverages", name: "Fresh Mango Juice 1L Bottle", rating: "(4.7)", star: "⭐⭐⭐⭐⭐", price: 80.00, oldPrice: "$95.00", img: shake },
        { id: 21, category: "Snacks", name: "Diet Roasted Makhana 100gm", rating: "(4.5)", star: "⭐⭐⭐⭐⭐", price: 90.00, oldPrice: "$110.00", img: apple }
    ];

    const sortedProducts = [...initialProducts].sort((a, b) => {
        if (sortBy === 'LowToHigh') return a.price - b.price;
        if (sortBy === 'HighToLow') return b.price - a.price;
        return 0;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className={style.productPageWrapper}>
            <div className='container'>
            <div className={style.topBar} data-aos="fade-down">
                <div className={style.leftControls}>
                    <button className={style.iconBtn}><FaFilter /></button>
                    <button className={`${style.iconBtn} ${style.active}`}><FaThLarge /></button>
                    <button className={style.iconBtn}><FaList /></button>
                    <span className={style.itemCount}>We found {sortedProducts.length} items for you!</span>
                </div>
                <div className={style.rightControls}>
                    <label>Sort By :</label>
                    <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}>
                        <option value="Featured">Featured</option>
                        <option value="LowToHigh">Price: Low to High</option>
                        <option value="HighToLow">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="row g-3">
                {currentItems.map((item) => (
                    <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={item.id}>
                        <div className={style.productCard} data-aos="fade-up" data-aos-delay={(item.id % itemsPerPage) * 50}>
                            <div className={style.imgContainer} onClick={() => handleProductClick(item)}>
                                <img src={item.img} alt={item.name} />
                                <div className={style.cartIconOverlay}>
                                    <FaShoppingBag />
                                </div>
                            </div>
                            <div className={style.cardBody}>
                                <p className={style.categoryName}>{item.category}</p>
                                <div className={style.ratingRow}>
                                    <span className={style.stars}>{item.star}</span>
                                    <span className={style.ratingNum}>{item.rating}</span>
                                </div>
                                <h6 className={style.productTitle} onClick={() => handleProductClick(item)}>
                                    {item.name}
                                </h6>
                                <div className={style.priceRow}>
                                    <span className={style.currentPrice}>${item.price.toFixed(2)}</span>
                                    <span className={style.oldPrice}><del>{item.oldPrice}</del></span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className={style.pagination} data-aos="fade-up">
                <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
                {[...Array(totalPages)].map((_, i) => (
                    <button 
                        key={i + 1} 
                        onClick={() => paginate(i + 1)}
                        className={currentPage === i + 1 ? style.activePage : ''}
                    >
                        {i + 1}
                    </button>
                ))}
                <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            </div>
        </div>
        </div>
    );
}

export default Product;