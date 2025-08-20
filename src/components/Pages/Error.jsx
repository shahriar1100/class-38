import React from 'react'
import { Link } from 'react-router-dom'
import Image from '../Image'
import errorImg from '/src/assets/error.gif'
import Container from '../Container'

const Error = () => {
  return (
    
    <>
    <Container>
        <Link to={"/"}>
        <Image ImgSrc={errorImg}/>
    </Link>
    </Container>
    </>
  )
}

export default Error