"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import CitySelector from "../components/CitySelector";

export type AddDataContextType = {
    openAddDataDialog: () => void;
    closeAddDataDialog: () => void;
}

const AddDataContext = createContext<AddDataContextType | null>(null);

export function AddDataProvider({ children }: { children: ReactNode }) {
    const [showDialog, setShowDialog] = useState<boolean>(true);
    const [selectedCity1, setSelectedCity1] = useState<string | null>(null);
    const [selectedCity2, setSelectedCity2] = useState<string | null>(null);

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

    return <AddDataContext.Provider value={{ openAddDataDialog, closeAddDataDialog }}>
        {children}
        {showDialog && <div className="fixed inset-0">
            <div className="relative w-full h-full flex justify-center items-center">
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
                            <button className="bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-700 hover:cursor-pointer duration-300" onClick={() => swapCities()}>Swap Cities</button>
                        </div>
                        <div className="border-b border-gray-800"></div>
                        <div className="p-1">
                            <span>Year Difference</span>
                            <input type="range" min="1" max="100" value="50" id="year-difference-range-input"></input>
                        </div>
                        <div className="border-b border-gray-800"></div>
                        <div className="p-1">
                            <span>Example Sentence</span>
                            <p className="text-center">sdasdasdaskdlşak</p>
                        </div>
                    </section>
                    <section className="grow flex justify-center items-center">
                        <button className="bg-blue-500 px-3 py-1 rounded-md grow m-2 hover:bg-blue-700 hover:cursor-pointer duration-300">Add Data</button>
                    </section>
                </div>
            </div>
        </div>}
    </AddDataContext.Provider>
}

export function useAddDataDialog() {
    const ctx = useContext(AddDataContext);
    if (!ctx) throw Error("useAddDataDialog must be used in AddDataProvider");
    return ctx;
}