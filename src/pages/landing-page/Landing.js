import React from 'react'
import { useSelector } from 'react-redux'
import Header from '../../components/header/Header'
import Content from './components/content/Content'
import Detail from './components/detail/Detail'
import Home from './components/home/Home'
import Sidebar from './components/sidebar/Sidebar'
import { LandingComp } from './Landing.style'

const Landing = () => {
  const { pathname } = useSelector(state => state.pathname)

  const renderSidebar = (pathname) => {
    switch (pathname) {
      case 'home':
        return <Home />
      case 'input_data':
        return <Content />
      case 'lihat_detail':
        return <Detail />
      default:
        return '...'
    }
  }

  return (
    <LandingComp>
      <Header />
      <div className='content-container'>
        <div className='container'>
          <div className='row'>
            <Sidebar />
            {
              renderSidebar(pathname)
            }
          </div>
        </div>
      </div>
    </LandingComp>
  )
}

export default Landing