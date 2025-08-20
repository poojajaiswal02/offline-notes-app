import React from 'react'
import './Header.css'
import StatusIndicator from './StatusIndicator'


const Header = ({isonline}) => {
  return (
    <>
    <div className='header'>
      <span >Note App </span>
      <span><StatusIndicator/></span>
    </div>
    </>
  )
}

export default Header