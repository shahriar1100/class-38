import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { Link } from 'react-router-dom'
import Image from '../Image'
import Ad_1 from '/src/assets/Ad_1.png'
import Ad_2 from '/src/assets/Ad_2.png'
import Ad_3 from '/src/assets/Ad_3.png'

const DiscountProduct = () => {
  return (
    <>
    <div className="bg-white h-600px my-[170px]">
      <Container>
        <Flex className={`justify-between`}>
          <div className="w-[49%]">
            <Link>
            <Image ImgSrc={Ad_1}/>
            </Link>
          </div>
          <div className="w-[49%] ">
            
            <Link to={'/'}>
            <Image ImgSrc={Ad_2} className={`mb-7`}/>
            </Link>
            <Link to={'/'}>
            <Image ImgSrc={Ad_3}/>
            </Link>
            
          </div>
        </Flex>
      </Container>
    </div>
    </>
  )
}

export default DiscountProduct