import React from 'react'
import style from '../style/Home.module.css'
import cover from '../img/cover.png'
import bur from '../img/bur.png'
import brek from '../img/break.png'
import dessert from '../img/dessert.png'
import juice from '../img/juice.png'
import fruit from '../img/fruit.png'
import coconut from '../img/coconut.png'
import saha from '../img/saha.png'
import star from '../img/star.png'
import line from '../img/line.png'
import sahale from '../img/sahale.png'
import veg from '../img/veg.png'
import HomeCard from './HomeCard'
import vella from '../img/vella.png'
import food from '../img/food.png'
import boy from '../img/boy.png'
import { useCart } from "../Context/UseContext"
import { useNavigate } from 'react-router-dom'

function Home() {
    const { addToCart } = useCart()
    const navigate = useNavigate()

    const handleAddAndGo = (product) => {
        addToCart(product)
        navigate('/cart')
    }

    const handleImageClick = (product) => {
        navigate('/ProductDetails', { state: { item: product } })
    }

    const categories = [
        { img: bur, text: "Main Dish", sub: "(86 dishes)" },
        { img: brek, text: "Break Fast", sub: "(26 dishes)" },
        { img: dessert, text: "Dessert", sub: "(26 dishes)" },
        { img: juice, text: "Browse All", sub: "(26 dishes)" },
        { img: fruit, text: "Breakfast Food", sub: "(26 dishes)" }
    ]

    const card1 = [
        { id: "a1", btn: 'save 35%', img: coconut, subtext: "Hodo Foods", text1: "All Natural Italian-Style Chicken Meatballs", num: "$238.8", num1: "$245.9", h6: "sold:90/150" },
        { id: "a2", btn: 'sale', img: saha, subtext: "Hodo Foods", text1: "All Natural Italian-Style Chicken Meatballs", num: "$238.8", num1: "$245.9", h6: "sold:90/150" },
        { id: "a3", btn: 'Best Sale', img: veg, subtext: "Hodo Foods", text1: "Angie’s Boomchickapop Swee and womnies", num: "$238.8", num1: "$245.9", h6: "sold:90/150" },
        { id: "a4", btn: 'save 15%', img: sahale, subtext: "Hodo Foods", text1: "Foster Farms Takeout Crispy Classic", num: "$238.8", num1: "$245.9", h6: "sold:90/150" }
    ]

    return (
        <div className={style.mainWrapper}>
            <div className={style.contentLimit}>
   
                <div className="text-center mb-5" data-aos="fade-in">
                    <img src={cover} alt="Hero Banner" className={style.cover} />
                </div>

                <div className="mb-4">
                    <h5 className="text-danger fw-bold small">Customer Favorites</h5>
                    <h1 className="fw-bold">Popular Categories</h1>
                </div>

                <div className={style.categoryGrid}>
                    {categories.map((val, i) => (
                        <div key={i} className={style.catCard} data-aos="zoom-in" data-aos-delay={i * 100}>
                            <img src={val.img} alt="" />
                            <h6 className="fw-bold m-0 mt-2">{val.text}</h6>
                            <p className="text-muted small mb-0">{val.sub}</p>
                        </div>
                    ))}
                </div>

                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
                    <h2 className="fw-bold m-0">Daily Best Sells</h2>
                    <div className="d-flex gap-4 fw-bold text-muted small">
                        <span className="text-success" style={{ borderBottom: '2px solid #3bb77e', cursor: 'pointer' }}>Featured</span>
                        <span style={{ cursor: 'pointer' }}>Popular</span>
                        <span style={{ cursor: 'pointer' }}>New Added</span>
                    </div>
                </div>

                <div className={style.dailyFlex}>
                    {card1.map((item) => {
                        const badgeStyle = {
                            backgroundColor: item.btn.toLowerCase().includes('save') ? '#3bb77e' : 
                                             item.btn.toLowerCase().includes('sale') ? '#67bcee' : '#f59758'
                        }
                        return (
                            <div key={item.id} className={style.productCard} data-aos="fade-up" data-aos-delay={Number(item.id.replace('a','')) * 100}>
                                <div className={style.badge} style={badgeStyle}>{item.btn}</div>
                                <div className={style.imgCenter}>
                                    <img src={item.img} alt="" onClick={() => handleImageClick(item)} />
                                </div>
                                <p className={style.subText}>{item.subtext}</p>
                                <h6 className={style.productName}>{item.text1}</h6>
                                <div className="text-warning small mb-2">★★★★☆</div>
                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <h5 className="text-success fw-bold m-0">{item.num}</h5>
                                    <del className="text-muted small">{item.num1}</del>
                                </div>
                                <div className={style.progressContainer}>
                                    <div className={style.progressBar}>
                                        <div className={style.progressFill} style={{ width: '75%' }}></div>
                                    </div>
                                    <p className={style.soldText}>{item.h6}</p>
                                </div>
                                <button className={style.addBtn} onClick={() => handleAddAndGo(item)}>🛒 Add To Cart</button>
                            </div>
                        )
                    })}
                </div>

                <div className="my-5">
                    <div id="dishCarousel" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-inner">
                            <div className="carousel-item active"><HomeCard /></div>
                            <div className="carousel-item"><HomeCard /></div>
                        </div>
                    </div>
                </div>

                <div className={style.whyChooseSection}>
                    <div className={style.imageHalf} data-aos="fade-right"><img src={food} alt="food" /></div>
                    <div className={style.contentHalf} data-aos="fade-left">
                        <h1 className="fw-bold mb-4 text-dark">Why People Choose us?</h1>
                        <div className={style.featureBox}>
                            <div className={style.iconWrapper}><span>🚚</span></div>
                            <div className={style.featureText}>
                                <h5>Convenient and Reliable</h5>
                                <p>Whether you dine in, take out, or order delivery, our service is fast and hassle-free.</p>
                            </div>
                        </div>
                        <div className={style.featureBox}>
                            <div className={style.iconWrapper}><span>🍔</span></div>
                            <div className={style.featureText}>
                                <h5>Quality Burgers</h5>
                                <p>Our burgers are grilled to perfection with juicy patties and flavorful toppings.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={style.banner} data-aos="fade-up">
                    <div className={style.bannerText}>
                        <h2 className="fw-bold">Stay home & get your daily <br /> needs from our shop</h2>
                        <p className={style.subTextBanner}>Start Your Daily Shopping with <span>Nest Mart</span></p>
                        <div className={style.subscribeBox}>
                            <input type="email" placeholder="Your email address" />
                            <button>Subscribe</button>
                        </div>
                    </div>
                    <div className={style.bannerImg}>
                        <img src={boy} alt="delivery boy" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home