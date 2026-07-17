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

    const [reloading, setReloading] = useState<boolean>(false);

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

    const reloadResults = async () => {
        /*
            This function is same as fetchResults,
            separated in case differs from it
        */

        setReloading(true);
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
        setReloading(false);
    }

    return (
        <div>
            <div className="flex justify-between gap-2 p-3 border-b border-b-gray-600">
                <span className="max-w-50">
                    <input type="text" placeholder="Search for city..." className="w-full px-3 rounded-2xl focus:outline-0 border border-gray-500" onChange={(e) => setSearch(e.target.value)} />
                </span>
                <button disabled={reloading} onClick={() => reloadResults()} className="stroke-white hover:stroke-blue-500 hover:cursor-pointer duration-300 disabled:stroke-gray-500 disabled:cursor-default">
                    <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" >
                        <path d="M12 4V2.5C12 2.22386 11.7761 2 11.5 2C11.3662 2 11.2378 2.05315 11.1432 2.14771L8.1432 5.14771C8.04863 5.24227 7.99548 5.37064 7.99548 5.50444C7.99548 5.63823 8.04863 5.7666 8.1432 5.86116L11.1432 8.86116C11.2378 8.95572 11.3662 9.00887 11.5 9.00887C11.7761 9.00887 12 8.78502 12 8.50887V7.00887C16.4183 7.00887 20 10.5906 20 15.0089C20 19.4271 16.4183 23.0089 12 23.0089C7.58172 23.0089 4 19.4271 4 15.0089C4 13.914 4.22513 12.8711 4.63009 11.9213M12 11.0089" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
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
