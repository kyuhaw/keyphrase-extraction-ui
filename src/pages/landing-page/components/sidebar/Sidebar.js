import React, { useState } from 'react'
import { SidebarComp } from './Sidebar.style'
import { IconDetail, IconHome, IconInputData } from '../../../../assets'
import { useDispatch, useSelector } from 'react-redux'
import { setPathname } from '../../../../redux/keyphraseSlice'

const Sidebar = () => {
  const { pathname } = useSelector(state => state.pathname)
  const dispatch = useDispatch()

  return (
    <SidebarComp>
      <div className='item' onClick={() => dispatch(setPathname('home'))} style={{ color : pathname == 'home' ? '#0072DB' : ''}}>
        <img src={IconHome} alt="IconHome" />
        <p className='title'>Home</p>
      </div>
      <div className='item' onClick={() => dispatch(setPathname('input_data'))} style={{ color : pathname == 'input_data' ? '#0072DB' : ''}}>
        <img src={IconInputData} alt="IconInputData" />
        <p className='title'>Keyphrase</p>
      </div>
      <div className='item' onClick={() => dispatch(setPathname('lihat_detail'))} style={{ color : pathname == 'lihat_detail' ? '#0072DB' : ''}}>
        <img src={IconDetail} alt="IconDetail" />
        <p className='title'>Lihat Detail</p>
      </div>

    </SidebarComp>
  )
}

export default Sidebar