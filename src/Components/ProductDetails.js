import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from "../Context/UseContext"; // Path correct-ah paarunga bro
import style from '../style/ProductDetails.module.css';

function ProductDetailes() {
    const location = useLocation();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = location.state?.item;
    const [priceRange, setPriceRange] = useState(250);
    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            navigate('/cart');
        }
    };

    if (!product) {
        return (
            <div className="container text-center mt-5">
                <h2>Product not found!</h2>
                <button className="btn btn-success" onClick={() => navigate('/')}>Go Back Home</button>
            </div>
        );
    }

    return (
        <div className={style.detailsWrapper}>
            <div className="container">
                <div className="row">

                    <div className="col-lg-3">
                        <div className={style.sidebar} data-aos="fade-right">
                            <h4>Product Category</h4>
                            <div className={style.catList}>
                                <div>Juice & Drinks <span>(20)</span></div>
                                <div>Dairy & Milk <span>(54)</span></div>
                                <div>Snack & Spice <span>(64)</span></div>
                            </div>

                            <h4 className="mt-4">Filter By Price</h4>
                            <input 
                                type="range" 
                                min="20" 
                                max="500" 
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                                className="w-100" 
                            />
                            <div className="d-flex justify-content-between mt-2">
                                <span>Price: $20 - ${priceRange}</span>
                            </div>
                            <button className={style.filterBtn}>Filter</button>

                            <div className={style.sidebarTags}>
                                <h4 className="mt-4">Product Tags</h4>
                                <div className="d-flex flex-wrap gap-2">
                                    <span className="badge bg-light text-dark">Vegetables</span>
                                    <span className="badge bg-light text-dark">Fruit</span>
                                    <span className="badge bg-light text-dark">Snacks</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-9">
                        <div className="row">
                            <div className="col-md-6" data-aos="zoom-in">
                                <div className={style.mainImgBox}>
                                    <img src={product.img} alt={product.text1} className={style.mainImg} />
                                </div>
                               
                            </div>

                            <div className="col-md-6" data-aos="fade-left">
                                <h1 className={style.productTitle}>{product.text1}</h1>
                                <div className={style.ratingText}>⭐⭐⭐⭐⭐ (75 Reviews)</div>
                                <div className={style.priceSection}>
                                    <span className={style.currentPrice}>{product.num}</span>
                                    <span className={style.oldPrice}>{product.num1 || "$123.25"}</span>
                                </div>
                                <p className={style.shortDesc}>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. In, iure minus error doloribus saepe natus?
                                </p>

                                <div className={style.productMeta}>
                                    <p><b>Brand:</b> ESTA BETTERU CO</p>
                                    <p><b>Diet Type:</b> Vegetarian</p>
                                    <p><b>Weight:</b> 200 Grams</p>
                                </div>

                                <div className={style.actionBox}>
                                    <input type="number" defaultValue="1" min="1" className={style.qtyInput} />
                                    <button className={style.cartBtn} onClick={handleAddToCart}>
                                        Add To Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className={style.tabsWrapper} data-aos="fade-up">
                            <div className={style.tabHeader}>
                                <span className={style.activeTab}>Description</span>
                                <span>Information</span>
                                <span>Review</span>
                            </div>
                            <div className={style.tabBody}>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Error in vero sapiente odio, error dolore vero temporibus consequatur, nobis veniam odit dignissimos...</p>
                                <h5>Packaging & Delivery</h5>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error in vero perferendis dolor!</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ProductDetailes;