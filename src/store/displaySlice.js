import {createSlice} from '@reduxjs/toolkit';

const displaySlice = createSlice({
    name: "display",
    initialState: "",
    reducers: {
        setDisplay: (state, action) => action.payload
    }
});

export const {setDisplay} = displaySlice.actions;

export default displaySlice.reducer;