import {createSlice} from '@reduxjs/toolkit';

const soundSetSlice = createSlice({
    name: "soundSet",
    initialState: {soundState: "1"},
    reducers: {
        setSoundSet: (state) => {
            state.soundState = state.soundState === "1" ? "2" : "1";
        }
    }
});

export const {setSoundSet} = soundSetSlice.actions;

export default soundSetSlice.reducer;