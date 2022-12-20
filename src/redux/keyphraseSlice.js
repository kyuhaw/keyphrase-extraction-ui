import { createSlice } from "@reduxjs/toolkit";


const keyphraseSlice = createSlice({
  name: 'keyphrase',
  initialState: {
    keyphrase: ''
  },
  reducers: {
    addKeyphrase: (state, action) => {
      state.keyphrase = action.payload
    }
  }
})

export const { addKeyphrase } = keyphraseSlice.actions

export default keyphraseSlice.reducer