import {createSlice} from "@reduxjs/toolkit";

const massageSlice = createSlice ({
    name: "massage",
    initialState: 'Enter correct city name',
    reducers: {
        setMessage: (state, action) =>  action.payload
        }

})

export  const { setMessage} = massageSlice.actions;
export default massageSlice.reducer;