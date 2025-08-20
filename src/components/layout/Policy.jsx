import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { PiNumberTwoBold } from "react-icons/pi";
import { FaTruck } from "react-icons/fa";
import { FaUndo } from "react-icons/fa";

const Policy = () => {
  return (
    <>
    <div className="bg-[#ffffff] py-6">
        <Container>
            <Flex className={`justify-between`}>
                <div className="flex items-center gap-2 text-2xl text-black">
                    <PiNumberTwoBold/>
                    <p className='text-[#6D6D6D] text-[16px]'>Two years warranty</p>
                </div>
                <div className="flex items-center gap-2 text-2xl text-black">
                    <FaTruck/>
                    <p className='text-[#6D6D6D] text-[16px]'>Two years warranty</p>
                </div>
                <div className="flex items-center gap-2 text-2xl text-black">
                    <FaUndo/>
                    <p className='text-[#6D6D6D] text-[16px]'>Two years warranty</p>
                </div>
            </Flex>
        </Container>
    </div>
    </>
  )
}

export default Policy