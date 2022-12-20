import React from 'react'
import { HeaderComp } from './Header.style'
import { logo } from '../../assets'

const Header = () => {
  return (
    <HeaderComp>
      <div className='container'>
        <div className='logo-container'>
          <img src={logo} alt="logo" />
          <p className='title'>Keyphrase Extraction Using TextRank</p>
        </div>
      </div>
    </HeaderComp>
  )
}

export default Header