"use client";

import cities from "@/data/cities/tr.json";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, ReactNode, useContext, useState } from "react";
import CitySelector from "../components/CitySelector";

export type AddDataContextType = {
    openAddDataDialog: () => void;
    closeAddDataDialog: () => void;
}

const AddDataContext = createContext<AddDataContextType | null>(null);

export function AddDataProvider({ children }: { children: ReactNode }) {
    const [showDialog, setShowDialog] = useState<boolean>(false);
    const [selectedCity1, setSelectedCity1] = useState<string | null>(null);
    const [selectedCity2, setSelectedCity2] = useState<string | null>(null);
    const [yearDifference, setYearDifference] = useState(10);
    const [saving, setSaving] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);

    const openAddDataDialog = () => {
        setShowDialog(true);
    }

    const closeAddDataDialog = () => {
        setShowDialog(false);
    }

    const swapCities = () => {
        let temp = selectedCity2?.toString() ?? null;
        setSelectedCity2(selectedCity1);
        setSelectedCity1(temp);
    }

    const generateExampleSentence = () => {
        const city1 = cities.find(
            option => option.id.toLowerCase() === selectedCity1
        );
        const city2 = cities.find(
            option => option.id.toLowerCase() === selectedCity2
        );

        if (city1 && city2) {
            if (city1.id == city2.id)
                return "Select different cities";

            return `${city2.name} lives ${yearDifference} year(s) earlier than ${city1.name}.`;
        }
        else {
            return "Select two cities.";
        }
    }

    const checkSendable = () => {
        const city1 = cities.find(
            option => option.id.toLowerCase() === selectedCity1
        );
        const city2 = cities.find(
            option => option.id.toLowerCase() === selectedCity2
        );

        return (city1 && city2 && city1.id != city2.id);
    }

    const sendData = async () => {
        try {
            setSaving(true);
            setError(false);
            const res = await fetch("/api/add-data", {
                method: "POST",
                body: JSON.stringify({ city1: selectedCity1, city2: selectedCity2, yearDifference })
            });

            if (res.status != 201) {
                throw await res.json();
            }

            closeAddDataDialog();
        }
        catch (error) {
            console.log(error);
            setError(true);
        }

        setSaving(false);
    }

    return <AddDataContext.Provider value={{ openAddDataDialog, closeAddDataDialog }}>
        {children}
        <AnimatePresence>
            {showDialog && <div className="fixed inset-0">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0.7 }}
                    transition={{ duration: 0.1, ease: "circOut" }}
                    className="relative w-full h-full flex justify-center items-center">
                    <div className="w-100 h-100 bg-gray-700 rounded-2xl *:not-last:border-b border-gray-400 flex flex-col">
                        <section className="flex justify-between items-center px-3 py-1">
                            <span className="text-xl">Add Data</span>
                            <button className="*:duration-300 *:hover:cursor-pointer" onClick={() => closeAddDataDialog()}>
                                <svg
                                    width="48px"
                                    height="48px"
                                    viewBox="0 0 24 24"
                                    className="hover:fill-blue-300 fill-white" >
                                    <path
                                        d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59L7.11 5.7a.996.996 0 1 0-1.41 1.41L10.59 12L5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"
                                    />
                                </svg>
                            </button>
                        </section>
                        <section className="grow-5 p-1 flex flex-col">
                            <p>Select cities and enter year difference between them.</p>
                            <div className="flex grow gap-3 mt-3">
                                <div className="grow flex flex-col items-center">
                                    <span className="mb-3">City 1</span>
                                    <CitySelector id="city1" selectedCity={selectedCity1} onCitySelection={(newCity) => setSelectedCity1(newCity)} />
                                </div>
                                <div className="border-r border-gray-800"></div>
                                <div className="grow flex flex-col items-center">
                                    <span className="mb-3">City 2</span>
                                    <CitySelector id="city2" selectedCity={selectedCity2} onCitySelection={(newCity) => setSelectedCity2(newCity)} />
                                </div>
                            </div>
                            <div className="border-b border-gray-800"></div>
                            <div className="p-1 flex justify-center items-center">
                                <button disabled={!checkSendable()} className="bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-700 hover:cursor-pointer duration-300 disabled:hover:bg-gray-500 disabled:bg-gray-500 disabled:hover:cursor-default" onClick={() => swapCities()}>Swap Cities</button>
                            </div>
                            <div className="border-b border-gray-800"></div>
                            <div className="p-1 flex justify-center items-center">
                                <div className="grow">Year Difference: {yearDifference}</div>
                                <div className="grow"><input className="w-full" type="range" min="1" max="25" value={yearDifference} onChange={(e) => setYearDifference(parseInt(e.target.value))} id="year-difference-range-input"></input></div>
                            </div>
                            <div className="border-b border-gray-800"></div>
                            <div className="p-1">
                                <span>Example Sentence</span>
                                <p className={`text-center ${checkSendable() ? "" : "italic"}`}>{generateExampleSentence()}</p>
                            </div>
                        </section>
                        <section className="grow flex flex-col">
                            <button disabled={!checkSendable() || saving} onClick={() => sendData()} className="bg-blue-500 px-3 py-1 rounded-md grow m-2 hover:bg-blue-700 hover:cursor-pointer duration-300 disabled:hover:bg-gray-500 disabled:bg-gray-500 disabled:hover:cursor-default">{saving ? "Saving" : "Add Data"}</button>
                            {error && <div className="text-red-400 text-center mb-1">Save Failed</div>}
                        </section>
                    </div>
                </motion.div>
            </div>}
        </AnimatePresence>
    </AddDataContext.Provider>
}

export function useAddDataDialog() {
    const ctx = useContext(AddDataContext);
    if (!ctx) throw Error("useAddDataDialog must be used in AddDataProvider");
    return ctx;
}