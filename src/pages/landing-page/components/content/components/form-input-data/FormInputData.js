import React from 'react'
import { FormInputDataComp } from './FormInputData.style'
import { get_score_keyphrase, keyphrase_extraction } from '../../../../../../api/api'
import { useDispatch } from 'react-redux'
import { addKeyphrase, setDataForm, setScoreKeyphrase } from '../../../../../../redux/keyphraseSlice'
import { useFormInputValidation } from 'react-form-input-validation'

const FormInputData = () => {

  const [fields, errors, form] = useFormInputValidation({
    title: "",
    abstract: "",
    // phone_number: "",
  }, {
    title: "required",
    abstract: "required",
    // phone_number: "required|numeric|digits_between:10,12"
  });

  // const [data, setData] = useState({
  //   title: '',
  //   abstract: '',
  //   golden_keyphrase: '',
  // })

  const dispatch = useDispatch()

  // const handleChange = (e) => {
  //   setData({
  //     ...data,
  //     [e.target.name]: e.target.value
  //   })
  //   console.log(data)
  // }

  const handleSubmit = async (e) => {
    const isValid = await form.validate(e);
    if (isValid) {
      console.log(fields, 'fields');
      e.preventDefault()
      dispatch(setDataForm(fields))
      keyphrase_extraction(fields).then(res => {
        dispatch(addKeyphrase(res))
      })
      get_score_keyphrase(fields).then(res => {
        dispatch(setScoreKeyphrase(res))
      })
    }
  }

  return (
    <FormInputDataComp>
      <div className='form-container'>
        <div className='header'>
          <p className='title'>Data Masukan</p>
        </div>
        <hr />
        <div className='form'>
          <form
            noValidate
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <div className='form-group'>
              <label htmlFor='title'>Input Judul</label> <br />
              <input
                type='text'
                className='form-control'
                name='title'
                // id='title'
                onChange={form.handleChangeEvent}
                onBlur={form.handleBlurEvent}
                value={fields.title}
                placeholder='Masukan Judul...'
              />
              <label className="error">
                {errors.title
                  ? errors.title
                  : ""}
              </label>
            </div>
            <div className='form-group'>
              <label htmlFor='abstract'>Input Abstrak</label> <br />
              <textarea
                className='form-control'
                // id='abstract'
                name='abstract'
                onChange={form.handleChangeEvent}
                onBlur={form.handleBlurEvent}
                value={fields.abstract}
                placeholder='Masukan Abstrak...'
              ></textarea>
              <label className="error">
                {errors.abstract
                  ? errors.abstract
                  : ""}
              </label>
            </div>
            {/* <div className='form-group'>
              <label htmlFor='golden_keyphrase'>Input Golden Keyphrase (*Optional)</label> <br />
              <input type='text' className='form-control' name='golden_keyphrase' id='golden_keyphrase' onChange={handleChange} placeholder='Masukan Golden Keyphrase digunakan untuk analisis hasil...' />
            </div> */}
            <div className='button'>
              <button type='submit' className='btn btn-primary'>Ekstrak Keyphrase</button>
            </div>
          </form>
        </div>
      </div>
    </FormInputDataComp>
  )
}

export default FormInputData
