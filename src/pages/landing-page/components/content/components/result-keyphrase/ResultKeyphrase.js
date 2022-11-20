import React from 'react'
import { useSelector } from 'react-redux'
import Tag from './component/Tag/Tag'
import { ResultKeyphraseComp } from './ResultKeyphrase.style'

const ResultKeyphrase = () => {
  const { keyphrase } = useSelector((state) => state.keyphrase)

  return (
    <ResultKeyphraseComp>
      <div className='result-container'>
        <div className='header'>
          <p className='title'>Hasil Ekstraksi Keyphrase</p>
        </div>
        <hr />
        <div className='badge-container'>
          {
            keyphrase === '' ? <p>Mohon tunggu beberapa saat setelah submit untuk mendapatan hasil</p> : keyphrase?.keyphrases?.map((item, index) => {
              return (
                <Tag key={index} data={item} />
              )
            })
          }
        </div>
      </div>
    </ResultKeyphraseComp>
  )
}

export default ResultKeyphrase