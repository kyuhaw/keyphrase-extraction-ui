import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  keyphrase: [],
  pathname: 'home',
  dataForm: {
    title: 'Belum ada judul, silakan cari keyphrase terlebih dahulu...',
    abstract: 'Belum ada abstrak, silakan cari keyphrase terlebih dahulu...',
    golden_keyphrase: 'Belum ada golden keyphrase, silakan cari keyphrase terlebih dahulu...',
  },
  scoreKeyphrase: [],
}

const keyphraseSlice = createSlice({
  name: 'keyphrase',
  initialState,
  reducers: {
    addKeyphrase: (state, action) => {
      state.keyphrase = action.payload
    },
    setPathname: (state, action) => {
      state.pathname = action.payload
    },
    setDataForm: (state, action) => {
      state.dataForm = action.payload
    },
    setScoreKeyphrase: (state, action) => {
      state.scoreKeyphrase = action.payload
    }
  }
})

export const { addKeyphrase, setPathname, setDataForm, setScoreKeyphrase } = keyphraseSlice.actions

export default keyphraseSlice.reducer