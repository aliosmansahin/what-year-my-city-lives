import CityPanel from "./CityPanel";

async function CityOrderList() {
    const res = await fetch("http://localhost:3000/api/get-results", {
        method: "GET",
    })

    const data = await res.json();

    var entries: [string, { year: number, votes: number }][] = [];

    if (data.success) {
        var results: Record<string, { year: number, votes: number }> = data.results;

        entries = Object.entries(results);
    }

    return (
        <CityPanel entries={entries} message={data.message} success={data.success} />
    )
}

export default CityOrderList