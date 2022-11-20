import React from 'react'
import { useSelector } from 'react-redux'
import { DetailComp } from './Detail.style'

const Detail = () => {
  const { dataForm, scoreKeyphrase, keyphrase } = useSelector(state => state.keyphrase)
  const { title, abstract, golden_keyphrase } = dataForm
  const { selected_keyphrase_with_score, ranking_every_syllable } = scoreKeyphrase
  const key = ['unigram', 'bigram', 'trigam']

  console.log(selected_keyphrase_with_score);

  const getRankingEverySyllable = (key) => {
    const rank = []
    const ranking = ranking_every_syllable?.[key]
    for (let i = 0; i < ranking?.length; i++) {
      rank.push({
        keyphrase: ranking[i][0],
        score: ranking[i][1]
      })
    }
    return (
      <>
        <p className='title'>{key}</p>
        <ul type='circle'>
          {
            rank.map((item, index) => {
              return (
                <li key={index}>
                  <p className='desc'>{item.keyphrase} {item.score}</p>
                </li>
              )
            })
          }
        </ul>
      </>
    )
  }

  return (
    <DetailComp>
      <div className='detail'>
        <p className='title-header'>Detail Hasil Ekstraksi</p>
        <hr />
        <div className='content'>
          <div className='section-title'>
            <p className='title'>Judul</p>
            <p className='desc'>{title}</p>
          </div>
          <div className='section-abstract'>
            <p className='title'>Abstrak</p>
            <p className='desc'>{abstract}</p>
          </div>
          <div className='section-scoring'>
            <p className='title'>Scoring</p>
            <ul type='circle'>
              {
                selected_keyphrase_with_score?.map((item, index) => {
                  return (
                    <li key={index}>
                      <p className='desc'>{item[0]} {item[1]}</p>
                    </li>
                  )
                })
              }
            </ul>
          </div>
          <div className='section-result'>
            <p className='title'>Hasil Lain Berdasarkan Jumlah Kata</p>
            <p className='caption'>Diambil berdasarkan 5 teratas dari masing” skor untuk tiap kata</p>
            <div className='group-result'>
              {
                key.map(item => getRankingEverySyllable(item))
              }
            </div>
          </div>
        </div>
      </div>
    </DetailComp>
  )
}

export default Detail