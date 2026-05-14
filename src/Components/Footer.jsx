import React from 'react'
import style from '../style/Footer.module.css'
import typ from '../img/type.png'
import face from '../img/face.png'
import bal from '../img/bal.png'
import x from '../img/x.png'
import ins from '../img/ins.png'
import logo from '../img/logo.png'

const Footer = () => {
  return (
    <footer className={style.footer}>
      <div className="container">
        <div className={style.grid}>

       
          <div className={style.col} data-aos="fade-up" data-aos-delay="100">
            <img src={logo} alt="Foodzy" className={style.logo} />
            <p className={style.desc}>
              FoodTrove is the biggest market of grocery products.
              Get your daily needs from our store.
            </p>
            <div className={style.info}>
              <p>📍 51 Green St. Huntington</p>
              <p>✉ example@email.com</p>
              <p>📞 +91 123 4567890</p>
            </div>
          </div>

          <div className={style.col} data-aos="fade-up" data-aos-delay="200">
            <h3>Company</h3>
            <ul>
              <li>About Us</li>
              <li>Delivery Information</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Contact Us</li>
              <li>Support Center</li>
            </ul>
          </div>

          <div className={style.col} data-aos="fade-up" data-aos-delay="300">
            <h3>Category</h3>
            <ul>
              <li>Dairy & Bakery</li>
              <li>Fruits & Vegetable</li>
              <li>Snack & Spice</li>
              <li>Juice & Drinks</li>
              <li>Chicken & Meat</li>
              <li>Fast Food</li>
            </ul>
          </div>

          <div className={style.col} data-aos="fade-up" data-aos-delay="400">
            <h3>Newsletter</h3>
            <div className={style.inputBox}>
              <input type="text" placeholder="Your email address" />
              <button>➤</button>
            </div>

            <div className={style.socials}>
              <img src={face} alt="facebook" />
              <img src={bal} alt="dribbble" />
              <img src={x} alt="twitter" />
              <img src={ins} alt="instagram" />
            </div>

            <div className={style.images}>
              <img src={typ} alt="payment methods" />
            </div>
          </div>

        </div>

        <div className={style.bottom}>
          <p>© 2026 <span>Foodzy</span>, All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer