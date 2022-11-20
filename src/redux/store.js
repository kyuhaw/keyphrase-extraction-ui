import { configureStore } from '@reduxjs/toolkit';
import keyphraseReducer from './keyphraseSlice';

export default configureStore({
  reducer: {
    keyphrase: keyphraseReducer,
    pathname: keyphraseReducer,
    dataForm: keyphraseReducer,
    scoreKeyphrase: keyphraseReducer,
  }
});