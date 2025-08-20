import React from 'react'
import Image from '../Image'
import banner from '/src/assets/banner.png'

const Banner = () => {
  return (
    <div className="bg-[#F5F5F3]">
      {/* <Image ImgSrc={banner}/> */}
     <div class=" bg-[url(/src/assets/banner.png)] py-[300px]"></div>
    </div>
  )
}

export default Banner