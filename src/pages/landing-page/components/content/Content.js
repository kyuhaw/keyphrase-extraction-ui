import React, { useContext } from 'react'
import FormInputData from './components/form-input-data/FormInputData'
import ResultKeyphrase from './components/result-keyphrase/ResultKeyphrase'
import { ContentComp } from './Content.style'

const Content = () => {
  return (
    <ContentComp>
      <FormInputData />
      <ResultKeyphrase />
    </ContentComp>
  )
}

export default Content