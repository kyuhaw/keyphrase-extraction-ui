import React from 'react'
import { HomeComp } from './Home.style'

const Home = () => {
  return (
    <HomeComp>
      <div className='home'>
        <h1 className='title'>Keyphrase Extraction</h1>
        <p>Keyphrase merupakan frasa kunci yang biasanya digunakan sebagai bentuk kesimpulan dari suatu jurnal, keyphrase dapat membantu dalam memahami isi dari suatu jurnal tanpa harus membaca secara keseluruhan isi jurnal.</p>
      </div>
    </HomeComp>
  )
}

export default Home