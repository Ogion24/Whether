

const Form = ({getWeather}) => {


    const handleSubmit = e => {
        e.preventDefault()
        const city = e.currentTarget.city.value.trim();
        getWeather(city);

    }
    return (
        <form onSubmit={handleSubmit}>
            {/*<p>Temp:{weatherInfo.temp}</p>*/}
            {/*<p>Pressure:{weatherInfo.pressure}</p>*/}
            <input type="text" name={'city'}/>
            <button type="submit">Get Weather</button>
        </form>


    );
};

export default Form;