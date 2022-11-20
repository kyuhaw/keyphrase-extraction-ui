import React, { useState } from 'react'
import { FormInputDataComp } from './FormInputData.style'
import { get_score_keyphrase, keyphrase_extraction } from '../../../../../../api/api'
import { useDispatch } from 'react-redux'
import { addKeyphrase, setDataForm, setScoreKeyphrase } from '../../../../../../redux/keyphraseSlice'

const FormInputData = () => {

  const [data, setData] = useState({
    title: '',
    abstract: '',
    golden_keyphrase: '',
  })
  const dispatch = useDispatch()

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
    console.log(data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setDataForm(data))
    keyphrase_extraction(data).then(res => {
      dispatch(addKeyphrase(res))
    })
    get_score_keyphrase(data).then(res => {
      dispatch(setScoreKeyphrase(res))
    })
  }

  return (
    <FormInputDataComp>
      <div className='form-container'>
        <div className='header'>
          <p className='title'>Data Masukan</p>
        </div>
        <hr />
        <div className='form'>
          <form>
            <div className='form-group'>
              <label htmlFor='title'>Input Judul</label> <br />
              <input type='text' className='form-control' name='title' id='title' onChange={handleChange} placeholder='Masukan Judul...' />
            </div>
            <div className='form-group'>
              <label htmlFor='abstract'>Input Abstrak</label> <br />
              <textarea className='form-control' id='abstract' name='abstract' onChange={handleChange} placeholder='Masukan Abstrak...'></textarea>
            </div>
            <div className='form-group'>
              <label htmlFor='golden_keyphrase'>Input Golden Keyphrase (*Optional)</label> <br />
              <input type='text' className='form-control' name='golden_keyphrase' id='golden_keyphrase' onChange={handleChange} placeholder='Masukan Golden Keyphrase digunakan untuk analisis hasil...' />
            </div>
            <div className='button'>
              <button type='submit' onClick={handleSubmit} className='btn btn-primary'>Ekstrak Keyphrase</button>
            </div>
          </form>
        </div>
      </div>
    </FormInputDataComp>
  )
}

export default FormInputData
