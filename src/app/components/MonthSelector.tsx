
interface MonthSelectorProps {
    selectedMonth: string; // "2026_07" format
    onChange: (monthId: string) => void;
}

function MonthSelector({ selectedMonth, onChange }: MonthSelectorProps) {
    const startYear = 2026;
    const startMonth = 7; //July

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    const currentMonthStr = String(currentMonth).padStart(2, '0');
    const currentMonthId = `${currentYear}_${currentMonthStr}`;

    if (selectedMonth === "")
        selectedMonth = currentMonthId;

    const generateMonths = () => {
        const options = [];
        const monthNames = [
            "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"
        ];

        for (let year = startYear; year <= currentYear; year++) {
            const startM = startYear === year ? startMonth : 1;
            const endM = currentYear === year ? currentMonth : 12;

            for (let month = startM; month <= endM; month++) {
                const monthStr = String(month).padStart(2, '0');
                const id = `${year}_${monthStr}`;
                const label = `${monthNames[month - 1]} ${year}`;

                options.push({ id, label });
            }
        }

        return options;
    }

    const monthOptions = generateMonths();

    const currentIndex = monthOptions.findIndex(m => m.id === selectedMonth);

    const handlePrev = () => {
        if (currentIndex > 0) {
            onChange(monthOptions[currentIndex - 1].id);
        }
    }
    const handleNext = () => {
        if (currentIndex < monthOptions.length - 1) {
            onChange(monthOptions[currentIndex + 1].id);
        }
    }

    return (
        <div className="flex items-center bg-slate-900 border border-slate-700 w-full rounded-2xl px-0.5 shadow-md">
            <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-2 text-slate-400 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-slate-400 transition hover:cursor-pointer"
                title="Previous Month"
            >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            <div className="flex-1 text-center px-2">
                <select
                    value={selectedMonth}
                    onChange={(e) => onChange(e.target.value)}
                    className="text-center bg-transparent text-slate-200 text-sm font-semibold cursor-pointer appearance-none focus:outline-none"
                >
                    {monthOptions.map((option) => (
                        <option key={option.id} value={option.id} className="bg-slate-900 text-slate-200 text-left">
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            <button
                onClick={handleNext}
                disabled={currentIndex === monthOptions.length - 1}
                className="px-2 text-slate-400 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-slate-400 transition hover:cursor-pointer"
                title="Next Month"
            >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>
        </div>
    )
}

export default MonthSelector