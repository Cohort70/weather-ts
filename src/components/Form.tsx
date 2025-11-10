import type {FormEvent} from "react";

interface FormProps {
    getWeather: (city: string) => void;
}

const Form = ({getWeather}: FormProps) => {

    const handleClickSubmit = (e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        getWeather(city);
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'} name={'city'}/>
            <button type={'submit'}>Get Weather</button>
        </form>
    );
};

export default Form;