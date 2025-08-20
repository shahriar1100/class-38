import React from 'react'
import Badgeproduct from './Badgeproduct'
import Image from './Image'
import Flex from './Flex'
import { FaHeart } from "react-icons/fa";
import { LuRefreshCcw } from "react-icons/lu";
import { FaCartPlus } from "react-icons/fa";




const Product = ({BdgeTxt,ProductImage}) => {
  return (
    <>
    <div className="relative group px-2">
        <Badgeproduct BadgeText={BdgeTxt} className={`absolute top-2 left-4`}/>
        <Image ImgSrc={ProductImage}/>
        <div className="hoverPart text-black absolute bottom-11 right-0  bg-white pr-2.5 opacity-0 group-hover:opacity-100 duration-500">
            <Flex className={`gap-x-2.5 items-center justify-end w-[300px] py-2`}>
                <h3>Add to Wish List</h3>
                <FaHeart/>
            </Flex>
            <Flex className={`gap-x-2.5 items-center justify-end w-[300px] py-2`}>
                <h3>Compare</h3>
                <LuRefreshCcw/>
            </Flex>
            <Flex className={`gap-x-2.5 items-center justify-end w-[300px] py-2`}>
                <h3>FaCartPlus</h3>
                <FaCartPlus/>
            </Flex>
        </div>
        <div className="">
            <Flex className={`items-center justify-between text-black py-2.5`}>
                <h3 className='font-semibold'>Basic Crew Neck Tee</h3>
            <p className='text-[#767676]'>$44.00</p>
            </Flex>
        </div>
    </div>
    </>
  )
}

export default Product