import React from 'react'

const Image = ({className,ImgSrc}) => {
  return (
    <img src={ImgSrc} className={`${className}`}/>
  )
}

export default Image