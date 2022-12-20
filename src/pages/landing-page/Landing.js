import React from 'react'
import Header from '../../components/header/Header'
import Content from './components/content/Content'
import { LandingComp } from './Landing.style'

const Landing = () => {

  return (
    <LandingComp>
      <Header />
      <div className='content-container'>
        <div className='container'>
            <Content />
        </div>
      </div>
    </LandingComp>
  )
}

export default Landing