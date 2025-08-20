import React from 'react'

const Badgeproduct = ({BadgeText,className}) => {
  return (
    <button className={`py-2 px-8 bg-black ${className}`}>{BadgeText}</button>
  )
}

export default Badgeproduct