import {setMessage} from "../message/massageSlice.js";
import {setWeather} from "../weather/weatherSlice.js";
import {api_key, base_url} from "../../utils/constants.jsx";



export const fetchWeather = city => async (dispatch) => {
    try {
        const res = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
        const data = await res.json();
        dispatch(setWeather({
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: new Date(data.sys.sunset * 1000)
        }));
        dispatch(setMessage(''))
    }
        catch(e) {
            console.log(e)
            dispatch (setMessage('Enter correct city name'))
            dispatch (setWeather({}))
        }
}


