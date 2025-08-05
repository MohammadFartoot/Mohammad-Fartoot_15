import citiesData from "./data/cities.json";
import {useEffect, useState} from "react";
import styles from "./Input.module.css";
import searchIcon from "./images/icons8-search-48.png"

const Input = () => {
    const [inputValue, setInputValue] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isFocused, setIsFocused] = useState(false);


    const hint = (event) => {
        if (event.key === "ArrowDown") {
            setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
        } else if (event.key === "ArrowUp") {
            setActiveIndex((prev) => Math.max(prev - 1, 0));
        } else if (event.key === "Enter") {
            if (activeIndex >= 0 && activeIndex < suggestions.length) {
                setInputValue(suggestions[activeIndex]);
                setSuggestions([]);
            }
        }
    }

    const handleChange = (event) => {
        setInputValue(event.target.value);
        setActiveIndex(-1);
    }

    useEffect(() => {
        if (inputValue === "") {
            setSuggestions([]);
            return;
        }
        const filteredCities = citiesData.filter((city) => city.includes(inputValue));
        setSuggestions(filteredCities);
    }, [inputValue]);


    const focusHandler = (event) => {
        setIsFocused(event.type === "focus");
    }

    return (
        <>
            <div className={styles.title}>
                <p>Choose your city:</p>
            </div>
            <div className={styles.input}>
                <input
                    type="text"
                    id="input"
                    value={inputValue}
                    onChange={handleChange}
                    onKeyDown={hint}
                    onFocus={focusHandler}
                    onBlur={focusHandler}
                />
                {isFocused && <img className={styles.icon} src={searchIcon} alt="search-icon"/>}
                <div className={styles.container}>
                    {suggestions.map((city, index) =>
                        <div className={index === activeIndex ? styles.active : ""} key={index} onClick={() => {
                            setInputValue(city);
                            setSuggestions([]);
                        }}>
                            <img className={styles.optionsIcon} src={searchIcon} alt="search-icon"/>
                            <span className={styles.city}> {city} </span>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Input;