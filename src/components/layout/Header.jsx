
import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import mainLogo from '/src/assets/Logo.png'
import { LuSquareMenu } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import { BsCaretDownFill } from "react-icons/bs";
import { FaCartPlus } from "react-icons/fa";
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
      <div className="py-8 bg-white">
        <Container>
          <Flex className="justify-between items-center">
            <Image ImgSrc={mainLogo}/>
            <ul className="flex items-center gap-x-8 text-[#767676]">
              <Link to="/"><li className="hover:text-black hover:font-bold duration-300">Home</li></Link>
              <Link to="/shop"><li className="hover:text-black hover:font-bold duration-300">Shop</li></Link>
              <Link to="/about"><li className="hover:text-black hover:font-bold duration-300">About</li></Link>
              <Link to="/contact"><li className="hover:text-black hover:font-bold duration-300">Contact</li></Link>
              <Link to="/journal"><li className="hover:text-black hover:font-bold duration-300">Journal</li></Link>    
            </ul>
            <div></div>
          </Flex>
        </Container>
      </div>

      <div className="headerTwo bg-[#F5F5F3] py-6">
        <Container>
          <Flex className="justify-between items-center">
            <div className="flex items-center gap-3 text-[#262626]">
              <LuSquareMenu />
              <h3>Shop by Category</h3>
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Search Products" 
                className="input input-secondary w-[500px] border-0 bg-white placeholder:text-[#C4C4C4]" 
              />
            </div>
            <div className="flex items-center gap-x-5">
              <div className="flex text-black text-[20px]">
                <FaUser />
                <BsCaretDownFill />
              </div>
              <div className="text-black text-[20px]">
                <FaCartPlus />
              </div>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  )
}

export default Header
