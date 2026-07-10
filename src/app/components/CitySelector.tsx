interface Props {
    id: string;
}

function CitySelector({ id }: Props) {
    return (
        <div className="flex flex-col">
            <label htmlFor={`${id}-choice`}>Select a city:</label>
            <input className="bg-white rounded-md text-black px-1" list="cities" id={`${id}-choice`} name={`${id}-choice`} placeholder="Type or select..." />
            <datalist id="cities">
                <option value="Google Chrome" />
                <option value="Mozilla Firefox" />
                <option value="Safari" />
                <option value="Microsoft Edge" />
            </datalist>
        </div>
    )
}

export default CitySelector