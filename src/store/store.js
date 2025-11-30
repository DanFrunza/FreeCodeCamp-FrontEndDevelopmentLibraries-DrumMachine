import {configureStore} from '@reduxjs/toolkit';
import displayReducer from './displaySlice';
import soundSetReducer from './soundSetSlice';

const store = configureStore({
    reducer: {
        display: displayReducer,
        soundSet: soundSetReducer,
    },
});

export default store;