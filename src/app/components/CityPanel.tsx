"use client";

import cities from "@/data/cities/tr.json";
import { useState } from "react";

export default function CityPanel({ entries, message, success = false }: { entries: [string, { year: number, votes: number }][], message?: string, success?: boolean }) {
    const [search, setSearch] = useState("");

    const getCityNameFromId = (id: string) => {
        return cities.find(city => city.id === id)?.name;
    }

    const filtered = entries
        .filter((item) => {
            const cityName = getCityNameFromId(item[0])?.toLowerCase();
            return cityName?.includes(search.toLowerCase());
        })
        .sort((a, b) => a[0].localeCompare(b[0]));

    return (
        <div>
            <div className="flex justify-between p-3 border-b border-b-gray-600"><span><input type="text" placeholder="Search for city..." className="px-3 rounded-2xl focus:outline-0 border border-gray-500" onChange={(e) => setSearch(e.target.value)} /></span><div><p>This Month</p></div></div>
            {message === "no-data" ? <div className="p-3 text-center">
                No Data
            </div> : !success ? <div className="p-3 text-center">
                Data Load Error
            </div> :
                <table className="w-full *:text-center">
                    <thead className="border-b border-b-gray-600 text-xl *:*:py-2"><tr><th>City</th><th>Year</th><th>Votes</th></tr></thead>
                    <tbody className="*:*:py-2 *:not-last:border-b *:not-last:border-b-gray-700 [&>tr]:hover:bg-gray-900 [&>tr]:duration-200">{filtered.map((city) => <tr key={city[0]} ><td>{getCityNameFromId(city[0])}</td><td>{city[1].year}</td><td>{city[1].votes}</td></tr>)}</tbody>
                </table>}
        </div>
    )
}
