import cities from "@/data/cities/tr.json";
import { useEffect, useState } from "react";

interface Props {
    id: string;
    selectedCity: string | null;
    onCitySelection: (newSelectedCity: string) => void;
}

function CitySelector({ id, selectedCity, onCitySelection }: Props) {
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const cityName = cities.find(option => option.id === selectedCity)?.name || "";
        setSearchTerm(cityName);
    }, [selectedCity, cities]);

    return (
        <div className="flex flex-col">
            <label htmlFor={`${id}-choice`}>Select a city:</label>
            <input className="bg-white rounded-md text-black px-1" list="cities"
                value={searchTerm}
                onChange={(event) => {
                    const inputValue = event.target.value;

                    setSearchTerm(inputValue);

                    const matchingOption = cities.find(
                        option => option.name.toLowerCase() === inputValue.toLowerCase()
                    );

                    if (matchingOption) {
                        onCitySelection(matchingOption.id);
                    } else if (inputValue === "") {
                        onCitySelection("");
                    }
                }}
                id={`${id}-choice`} name={`${id}-choice`} placeholder="Type or select..." />
            <datalist id="cities">
                {cities.map((city) => <option value={city.name} key={city.id} />)}
            </datalist>
        </div>
    )
}

export default CitySelector