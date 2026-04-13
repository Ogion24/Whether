import{configureStore} from "@reduxjs/toolkit";
import weather from"../features/weather/weatherSlice.js";
import message from "../features/message/massageSlice.js";

export const store = configureStore({
    reducer: {
        weather,
        message
    }
})