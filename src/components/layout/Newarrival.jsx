import React from 'react'
import Container from '../Container'
import Product from '../Product'
import product1 from '/src/assets/product (1).png'
import product2 from '/src/assets/product (2).png'
import product3 from '/src/assets/product (3).png'
import product4 from '/src/assets/product (4).png'
// for slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import SampleNextArrow from "../SampleNextArrow";
import SamplePrevArrow from "../SamplePrevArrow";
// for slider

const Newarrival = () => {
    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
  return (
    <>
   <div className="my-10">
    <Container>
     <h2 className='text-3xl font-bold text-black pb-4'>New Arrivals</h2>
       <div>
         <Slider {...settings}>
      <div>
        <Product BdgeTxt={'10%'} ProductImage={product1}/>
      </div>
      <div>
        <Product BdgeTxt={'New'} ProductImage={product2}/>
      </div>
      <div>
       <Product BdgeTxt={'New'} ProductImage={product4}/>
      </div>
      <div>
        <Product BdgeTxt={'18%'} ProductImage={product3}/>
      </div>
      <div>
        <Product BdgeTxt={'New'} ProductImage={product2}/>
      </div>
      <div>
        <Product BdgeTxt={'18%'} ProductImage={product3}/>
      </div>
    </Slider>
       </div>
    </Container>
   </div>

    </>

  )
}

export default Newarrival