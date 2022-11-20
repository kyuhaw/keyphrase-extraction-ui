const addKeyphrase = (data) => ({
  type: 'addKeyphrase',
  payload: data
})

const setPathname = (data) => ({
  type: 'setPathname',
  payload: data
})

const setDataForm = (data) => ({
  type: 'setDataForm',
  payload: data
})

const setScoreKeyphrase = (data) => ({
  type: 'setScoreKeyphrase',
  payload: data
})

export { addKeyphrase, setPathname, setDataForm, setScoreKeyphrase }