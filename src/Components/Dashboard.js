import img from '../Imgaes/woman shopping.jpg'
import imege from '../Imgaes/jewallary.jpg'
export default function Dashboard() {
    return (
        <>

            <div className="backgroung-img">


                <div className='about-card'>
                    <img src={img} alt='shopping' className='card-image'></img>

                    <div className='card-para'>
                        <p className='card-paragraph'>
                            This product is designed with high-quality materials to ensure durability and comfort.
                            It features a modern design that fits perfectly into your daily lifestyle. Easy to use, reliable, and built to last, it is an ideal choice for everyday needsUpgrade your wardrobe with this stylish and comfortable outfit.
                            Made from premium fabric, it offers a soft feel and perfect fit. Suitable for both casual and semi-formal occasions, this piece combines fashion with functionality.
                            We provide skincare product is formulated with natural ingredients to nourish and protect your skin.

                        </p>
                    </div>
                </div>
            </div>
            <div className='card-jew'>
                <div className='card-jew-card'>
                    <img src={imege} alt='shopping' className='card-image1' ></img>
                        <p>
                           Jewellery plays an important role in shopping, as it is not only a fashion accessory but also a symbol of beauty, status, and tradition. People buy jewellery for different purposes such as daily wear, special occasions, weddings, and gifting. It enhances a person’s appearance and adds elegance to any outfit.
                           There are different types of jewellery available in the market, including gold, silver, diamond, and artificial fashion jewellery. Gold jewellery is very popular, especially in countries like India, where it is also considered a form of investment. Diamond jewellery is known for its luxury and is often chosen for engagements and special celebrations. On the other hand, artificial jewellery is affordable, trendy, and suitable for everyday use.
                           With the growth of online shopping, buying jewellery has become easier. Customers can explore a wide variety of designs, compare prices, and read reviews before making a purchase. However, while shopping for jewellery.
                        </p>
                </div>
            </div>
            <div className='app-about'>
                <div className='para-heading'>
                    <h1>
                       Finding New Style our Brand
                    </h1>
                
                   <p> we believe in the power of simplicity and style, inspired by the timeless elegance of modern fashion. Our collection of fashion clothing and jewellery is carefully curated to bring together comfort, quality, and contemporary design. Each piece is crafted with attention to detail, using premium materials that enhance both appearance and durability.
                      With a focus on trendy styles, elegant designs, and everyday comfort, we offer clothing that suits every occasion from casual wear to special events. Our jewellery collection adds the perfect finishing touch, combining sophistication with modern aesthetics to complement your personal style.
                    </p>
                </div>
            </div>
            <div>
               <hr></hr>
               <div className='Footer'>
                   <h1>Already account <a >SignIn</a>?<a href='/SignupForm'>SignUp</a></h1>
                   <div className='footer_achor'>
                      <p>about</p>  
                      <p>Contact US</p> 
                   </div> 
               </div>
            </div>


        </>
    )
}