import React from 'react'
import style from '../style/HomeCard.module.css'
import heart from '../img/heart.png'
import fatto from '../img/fattoush.png'
import veg from '../img/veg.png'
import egg from '../img/egg.png'
import { useNavigate } from 'react-router-dom'

function HomeCard() {
    const navigate = useNavigate();
    
    const handleImageClick = (product) => {
        navigate('/ProductDetails', { state: { item: product } });
    };

    const cardData = [
        { img1: heart, img: fatto, title: "Fattoush salad", p: "Description of the item" },
        { img1: heart, img: veg, title: "Vegetable salad", p: "Description of the item" },
        { img1: heart, img: egg, title: "Egg salad", p: "Description of the item" }
    ];

    return (
        <div className="container">
            <div className="" style={{display:'block' ,marginTop:'5rem'}}>
                <h6 style={{justifySelf:'start', color:'red'}}>Special Dishes</h6>
                <h2 style={{justifySelf:'start', }} >Standout Dishes <br /> From Our Menu</h2>
            </div>
            <div className={style.cards} id={style.cards}>
                {cardData.map((item, index) => (
                    <div key={index} className={style.card}>
                        {/* Like Button */}
                        <div className={style.button}>
                            <button className={style.btn}>
                                <img src={item.img1} alt="Like" />
                            </button>
                        </div>

                        <img 
                            src={item.img} 
                            alt={item.title} 
                            onClick={() => handleImageClick(item)} 
                            style={{ cursor: 'pointer' }} 
                        />

                        <h3 className={style.title}>{item.title}</h3>
                        <p className={style.p}>{item.p}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomeCard;