import type {WeatherInfo} from "../utils/types";

interface WeatherProps {
    weather: Partial<WeatherInfo>;
    message: string;
}

const Weather = ({weather, message}: WeatherProps) => {
    if (message) {
        return (
            <div className={'infoWeath'}>
                {message}
            </div>
        )
    } else {
        return (
            <div className={'infoWeath'}>
                <p>Location: {weather.country}, {weather.city}</p>
                <p>Temp: {weather.temp}</p>
                <p>Pressure: {weather.pressure}</p>
                <p>Sunset: {weather.sunset?.toLocaleTimeString()}</p>
            </div>
        )
    }
}

export default Weather;