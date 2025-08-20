import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { Link } from 'react-router-dom'
import Image from '../Image'
import footerLogo from '/src/assets/Logo.png'
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";





const Footer = () => {
  return (
    <div className="footer bg-[#F5F5F3] py-14">
      <Container>
        <Flex className={`w-[1320px] justify-between`}>
          <div className="">
            <h3 className='pb-3 text-[16px] font-bold text-[#262626]'>Menu</h3>
            <ul className="text-[#767676] flex flex-col gap-y-2">
              <Link to="/"><li className="hover:text-black hover:font-bold duration-300">Home</li></Link>
              <Link to="/shop"><li className="hover:text-black hover:font-bold duration-300">Shop</li></Link>
              <Link to="/about"><li className="hover:text-black hover:font-bold duration-300">About</li></Link>
              <Link to="/contact"><li className="hover:text-black hover:font-bold duration-300">Contact</li></Link>
              <Link to="/journal"><li className="hover:text-black hover:font-bold duration-300">Journal</li></Link>    
            </ul>
          </div>
          <div className="">
            <h3 className='pb-3 text-[16px] font-bold text-[#262626]'>Shop</h3>
            <ul className="text-[#767676] flex flex-col gap-y-2">
              <Link to="/"><li className="hover:text-black hover:font-bold duration-300">Category 1</li></Link>
              <Link to="/shop"><li className="hover:text-black hover:font-bold duration-300">Category 2</li></Link>
              <Link to="/about"><li className="hover:text-black hover:font-bold duration-300">Category 3</li></Link>
              <Link to="/contact"><li className="hover:text-black hover:font-bold duration-300">Category 4</li></Link>
              <Link to="/journal"><li className="hover:text-black hover:font-bold duration-300">Category 5</li></Link>    
            </ul>
          </div>
          <div className="">
            <h3 className='pb-3 text-[16px] font-bold text-[#262626]'>Help</h3>
            <ul className="text-[#767676] flex flex-col gap-y-2">
              <Link to="/"><li className="hover:text-black hover:font-bold duration-300">Privacy Policy</li></Link>
              <Link to="/shop"><li className="hover:text-black hover:font-bold duration-300">Terms & Conditions</li></Link>
              <Link to="/about"><li className="hover:text-black hover:font-bold duration-300">Special E-shop</li></Link>
              <Link to="/contact"><li className="hover:text-black hover:font-bold duration-300">Shipping</li></Link>
              <Link to="/journal"><li className="hover:text-black hover:font-bold duration-300">Secure Payments</li></Link>    
            </ul>
          </div>
          <div className="">
            <h3 className='pb-3 text-[16px] font-bold text-[#262626]'>(052) 611-5711</h3>
            <h3 className='pb-3 text-[16px] font-bold text-[#262626]'>company@domain.com</h3>
           <p className='text-[#6D6D6D]'>575 Crescent Ave. Quakertown, PA 18951</p>
            
          </div>     
          <div className="">
            <Image ImgSrc={footerLogo}/>
          </div>
        </Flex>
        <Flex className='py-14 justify-between w-[1320px]'>
          <div className="text-black text-[18px] flex gap-2.5">
            <FaFacebookF />
            <FaLinkedinIn/>
            <IoLogoInstagram/>
          </div>
          <div className="">
            <p className='text-[#6D6D6D]'>2020 Orebi Minimal eCommerce Figma Template by Adveits</p>
          </div>
        </Flex>
      </Container>
    </div>
  )
}

export default Footer