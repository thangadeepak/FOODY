import React from 'react'
import moor from '../img/moor.png'
import style from '../style/Blog.module.css'
import apple from '../img/apple.png'
import pattai from '../img/pattai.png'
import face from '../img/face.png'
import bal from '../img/bal.png'
import x from '../img/x.png'
import ins from '../img/ins.png'

const Blog = () => {
    const posts = [
        {
            img: apple,
            title: "Lorem ipsum dolor consectetur adipisicing elit. Molestias, dolorum!",
        },
        {
            img: pattai,
            title: "Lorem ipsum dolor consectetur adipisicing elit. Molestias, dolorum!",
        },
    ];

    return (
        <div className={style.blogPageWrapper}>
            <div className="container-fluid" style={{ backgroundColor: "#F53E32" }}>
                <div className="container" style={{ display: "flex", justifyContent: "space-between", color: "white", padding: "15px 0" }}>
                    <h6>Blog Details</h6>
                    <p>Home - Blog Details</p>
                </div>
            </div>

            <div className="container" id={style.container} data-aos="fade-up">
                <img src={moor} alt="Main Blog" style={{ width: '100%', height: 'auto', borderRadius: '8px' }} />
                <h6 style={{ marginTop: '20px' }}>
                    <span style={{ color: "red" }}>By Admin </span>/ 07 Comment / Date - 09, 09, 2024
                </h6>
                <h2>Health Benefits of a Raw food</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde mollitia nihil sunt reprehenderit natus, soluta officia iure enim itaque. Iste qui exercitationem et odit beatae debitis ratione molestiae quis atque.</p>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed doloribus dolor odio nobis eum voluptatem laudantium magni veritatis sint! Aspernatur est quisquam modi laudantium. Assumenda neque vitae corrupti asperiores, quos vel aliquid hic nisi nostrum repellendus dolorem placeat vero odit.</p>
            </div>

            <div className={style.container}>
                <div className={style.cardWrapper}>
                    {posts.map((item, index) => (
                        <div key={index} className={style.card} data-aos="fade-up" data-aos-delay={index * 100}>
                            <img src={item.img} alt="post" />
                            <div className={style.cardText}>
                                <span className={style.dot}>➜</span>
                                <p>{item.title}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={style.highlightBox} data-aos="zoom-in">
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat repellat
                        earum architecto odit soluta quas odio distinctio quae numquam? Quaerat
                        nulla blanditiis possimus quae. Iusto doloribus, est aliquam delectus pariatur.
                    </p>
                    <h4>John martin</h4>
                    <div className={style.commentIcon}>💬</div>
                </div>

                <p className={style.bottomText}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores officia
                    magni explicabo fuga molestiae architecto ipsa excepturi laudantium molestias,
                    assumenda vel fugiat hic exercitationem.
                </p>

                <div className={style.tags} data-aos="fade-up">
                    <div className={style.tagGroup}>
                        <span>Cabbage</span>
                        <span>Appetizer</span>
                        <span>Meat Food</span>
                    </div>
                    <div className={style.socialGroup}>
                        <img src={face} alt="facebook" />
                        <img src={bal} alt="basketball" />
                        <img src={x} alt="twitter" />
                        <img src={ins} alt="instagram" />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Blog;