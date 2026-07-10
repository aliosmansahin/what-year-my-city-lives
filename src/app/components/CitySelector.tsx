import cities from "@/data/cities/tr.json";

interface Props {
    id: string;
    onCitySelection: (newSelectedCity: string) => void;
}

function CitySelector({ id, onCitySelection }: Props) {
    return (
        <div className="flex flex-col">
            <label htmlFor={`${id}-choice`}>Select a city:</label>
            <input className="bg-white rounded-md text-black px-1" list="cities"
                onChange={(event) => {
                    const inputValue = event.target.value;

                    const matchingOption = Array.from(cities).find(option => option.name === inputValue);

                    if (matchingOption) {
                        const selectedId = matchingOption.id;

                        onCitySelection(selectedId);
                    }
                }}
                id={`${id}-choice`} name={`${id}-choice`} placeholder="Type or select..." />
            <datalist id="cities">
                {cities.map((city) => <option value={city.name} />)}
            </datalist>
        </div>
    )
}

export default CitySelector