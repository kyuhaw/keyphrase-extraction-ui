import React from 'react'
import { FormInputDataComp } from './FormInputData.style'
import { keyphrase_extraction } from '../../../../../../api/api'
import { useDispatch } from 'react-redux'
import { addKeyphrase } from '../../../../../../redux/keyphraseSlice'
import { useFormInputValidation } from 'react-form-input-validation'

const FormInputData = () => {

  const [fields, errors, form] = useFormInputValidation({
    title: "",
    abstract: "",
  }, {
    title: "required",
    abstract: "required",
  });

  const dispatch = useDispatch()

  const handleSubmit = async (e) => {
    const isValid = await form.validate(e);
    if (isValid) {
      e.preventDefault()
      keyphrase_extraction(fields).then(res => {
        dispatch(addKeyphrase(res))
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
