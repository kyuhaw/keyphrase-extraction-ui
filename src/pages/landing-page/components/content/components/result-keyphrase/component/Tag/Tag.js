import React from 'react'
import { TagComp } from './Tag.style'

const Tag = ({data}) => {

  const type = (data) => {
    const space = data.split(' ')
    if (space.length === 1) {
      return 'unigram'
    } else if (space.length === 2) {
      return 'bigram'
    } else if (space.length === 3) {
      return 'trigram'
    }
  }

  return (
    <TagComp type={type(data)}>
      <p className='tag'>{data}</p>
    </TagComp>
  )
}

export default Tag