import React from 'react'
import { BadgeComp } from './Badge.style'

const Badge = ({data}) => {

  const type = (data) => {
    const space = data.split(' ')
    if (space.length == 1) {
      return 'unigram'
    } else if (space.length == 2) {
      return 'bigram'
    } else if (space.length == 3) {
      return 'trigram'
    }
  }

  return (
    <BadgeComp type={type(data)}>
      <p className='badge'>{data}</p>
    </BadgeComp>
  )
}

export default Badge