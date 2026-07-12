import cities from "@/data/cities/tr.json";

async function CityOrderList() {
    const getCityNameFromId = (id: string) => {
        return cities.find(city => city.id === id)?.name;
    }

    const res = await fetch("http://localhost:3000/api/get-results", {
        method: "GET",
    })

    const data = await res.json();

    console.log(data);

    var sorted: [string, { year: number, votes: number }][] = [];

    if (data.success) {
        var results: Record<string, { year: number, votes: number }> = data.results;

        var entries = Object.entries(results);

        sorted = entries.sort((a, b) => a[0].localeCompare(b[0]));
    }

    return (
        <div>
            <div className="flex justify-between p-3 border-b border-b-gray-600"><h2>Current Index</h2><div><p>This Month</p></div></div>
            {data.message === "no-data" ? <div className="p-3 text-center">
                No Data
            </div> : !data.success ? <div className="p-3 text-center">
                Data Load Error
            </div> :
                <table className="w-full *:text-center">
                    <thead className="border-b border-b-gray-600 text-xl *:*:py-2"><tr><th>City</th><th>Year</th><th>Votes</th></tr></thead>
                    <tbody className="*:*:py-2 *:not-last:border-b *:not-last:border-b-gray-700 [&>tr]:hover:bg-gray-900 [&>tr]:duration-200">{sorted.map((city) => <tr key={city[0]} ><td>{getCityNameFromId(city[0])}</td><td>{city[1].year}</td><td>{city[1].votes}</td></tr>)}</tbody>
                </table>}
        </div>
    )
}

export default CityOrderList