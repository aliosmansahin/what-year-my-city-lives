"use client";

import cities from "@/data/cities/tr.json";
import { useEffect, useState } from "react";
import MonthSelector from "./MonthSelector";

enum OrderMode {
    City,
    Year,
    Votes,
}

export default function CityPanel({ entries, message, success = false }: { entries: [string, { year: number, votes: number }][], message?: string, success?: boolean }) {
    const [search, setSearch] = useState("");
    const [orderMode, setOrderMode] = useState<OrderMode>(OrderMode.City);
    const [orderType, setOrderType] = useState<"desc" | "asc">("asc");
    const [selectedMonth, setSelectedMonth] = useState("");

    const getCityNameFromId = (id: string) => {
        return cities.find(city => city.id === id)?.name;
    }

    const sortAndFilterResults = (entriesToManipulate: [string, { year: number, votes: number }][]) => {
        let filtered = entriesToManipulate
            .filter((item) => {
                const cityName = getCityNameFromId(item[0])?.toLowerCase();
                return cityName?.includes(search.toLowerCase());
            });

        switch (orderMode) {
            case OrderMode.City:
                filtered = filtered.sort((a, b) => orderType === "asc" ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]));
                break;
            case OrderMode.Year:
                filtered = filtered.sort((a, b) => orderType === "asc" ? b[1].year - a[1].year : a[1].year - b[1].year);
                break;
            case OrderMode.Votes:
                filtered = filtered.sort((a, b) => orderType === "asc" ? b[1].votes - a[1].votes : a[1].votes - b[1].votes);
                break;
        }

        return filtered;
    }

    const [messageState, setMessageState] = useState(message);
    // const [entriesState, setEntriesState] = useState(entries);
    const [filteredState, setFilteredState] = useState(sortAndFilterResults(entries));
    const [successState, setSuccessState] = useState(success);

    const fetchResults = async () => {
        const res = await fetch("/api/get-results", {
            method: "GET",
            headers: { month: selectedMonth },
        })

        const data = await res.json();

        if (data.success) {
            var results: Record<string, { year: number, votes: number }> = data.results;

            entries = Object.entries(results);

            setFilteredState(sortAndFilterResults(entries));
        }

        setMessageState(data.message);
        setSuccessState(data.success);
    }

    useEffect(() => {
        setFilteredState(sortAndFilterResults(entries));
    }, [search]);

    useEffect(() => {
        if (selectedMonth !== "")
            fetchResults();
    }, [selectedMonth]);

    const columnNames = ["City", "Year", "Votes"];

    const updateOrder = (index: number) => {
        const clickedCurrent = index === orderMode;

        setOrderMode(index as OrderMode);

        if (clickedCurrent)
            setOrderType(orderType === "asc" ? "desc" : "asc");
    }

    return (
        <div>
            <div className="flex justify-between gap-2 p-3 border-b border-b-gray-600">
                <span className="max-w-50">
                    <input type="text" placeholder="Search for city..." className="w-full px-3 rounded-2xl focus:outline-0 border border-gray-500" onChange={(e) => setSearch(e.target.value)} />
                </span>
                <span className="max-w-50">
                    <MonthSelector onChange={(monthId) => setSelectedMonth(monthId)} selectedMonth={selectedMonth} />
                </span>
            </div>
            {messageState === "no-data" ? <div className="p-3 text-center">
                No Data
            </div> : !successState ? <div className="p-3 text-center">
                Data Load Error
            </div> :
                <table className="w-full *:text-center">
                    <thead className="border-b border-b-gray-600 text-xl *:*:py-2">
                        <tr>{columnNames.map((col, index) =>
                            <th key={col}>
                                <div className="flex justify-center items-center gap-1 hover:text-blue-400 hover:cursor-pointer duration-200" onClick={() => updateOrder(index)}>
                                    {orderMode === index && (orderType === "asc" ? (
                                        <svg fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    ) : (
                                        <svg fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                                        </svg>
                                    ))}
                                    <span>{col}</span>
                                </div>
                            </th>)}
                        </tr>
                    </thead>
                    <tbody className="*:*:py-2 *:not-last:border-b *:not-last:border-b-gray-700 [&>tr]:hover:bg-gray-900 [&>tr]:duration-200">
                        {filteredState.map((city) =>
                            <tr key={city[0]} >
                                <td>{getCityNameFromId(city[0])}</td>
                                <td>{city[1].year}</td>
                                <td>{city[1].votes}</td>
                            </tr>
                        )}
                    </tbody>
                </table>}
        </div>
    )
}
