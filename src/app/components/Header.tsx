"use client";

import Link from "next/link";
import { useAddDataDialog } from "../context/AddDataContext";

function Header() {
    const { openAddDataDialog } = useAddDataDialog();

    return (
        <div className="border-b sticky top-0 bg-black">
            <header className="sm:min-w-160 sm:w-2/5 not-sm:w-full flex justify-between items-center m-auto h-15 *:hover:text-blue-300 *:duration-300 *:hover:cursor-pointer">
                <Link href={"/"}>
                    <h1 className="text-xl">WhatYearMyCityLives</h1>
                </Link>
                <button className="p-3" onClick={() => openAddDataDialog()}>Add Data</button>
            </header>
        </div >
    )
}

export default Header