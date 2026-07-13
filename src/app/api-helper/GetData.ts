import { db } from "../firebase/admin";

export default async function GetData({ monthId }: { monthId?: string | null }) {
    const startPeriod = "2026_07";

    /* If there is a month requested, get month and year from them */
    const [yearStr, monthStr] = monthId?.split("_") ?? [null, null];
    const requestedYear = Number(yearStr);
    const requestedMonth = Number(monthStr);

    const date = new Date();

    const currentYear = date.getFullYear();
    const currentMonth = date.getMonth() + 1;

    const currentMonthStr = String(currentMonth).padStart(2, '0');
    const currentPeriod = `${String(currentYear)}_${currentMonthStr}`;

    const searchYear = requestedYear || currentYear;
    const searchMonth = requestedMonth || currentMonth;

    if (monthId && !(monthId >= startPeriod && monthId <= currentPeriod))
        throw "not-found";

    const snapshot = await db.collectionGroup('months')
        .where('year', '==', searchYear)
        .where('month', '==', searchMonth)
        .get();

    const cityScores: Record<string, number> = {};
    const cityVotes: Record<string, number> = {};
    const totalVotesOfCities: Record<string, number> = {};

    snapshot.docs.forEach((item) => {
        const data = item.data();
        const pairId = item.ref.parent.parent?.id;
        if (!pairId) return;

        const [cityA, cityB] = pairId.split("___");
        const avgDiff = data.totalDifference / data.totalVotes;

        /* CityA */
        cityScores[cityA] = (cityScores[cityA] || 0) + avgDiff;
        cityVotes[cityA] = (cityVotes[cityA] || 0) + 1;
        totalVotesOfCities[cityA] = (totalVotesOfCities[cityA] || 0) + data.totalVotes;

        /* CityB */
        cityScores[cityB] = (cityScores[cityB] || 0) - avgDiff;
        cityVotes[cityB] = (cityVotes[cityB] || 0) + 1;
        totalVotesOfCities[cityB] = (totalVotesOfCities[cityB] || 0) + data.totalVotes;
    });

    const cities = Object.keys(cityScores);
    if (cities.length === 0) {
        return {};
    }

    const cityScoreResults: Record<string, number> = {};
    let totaScoreResults = 0;

    cities.forEach(city => {
        cityScoreResults[city] = cityScores[city] / cityVotes[city];
        totaScoreResults += cityScoreResults[city];
    });

    const countryAvg = totaScoreResults / cities.length;

    const results: Record<string, { year: number, votes: number }> = {};
    cities.forEach(city => {
        const deviation = cityScoreResults[city] - countryAvg;
        results[city] = { year: Math.round(currentYear + deviation), votes: totalVotesOfCities[city] };
    });

    return results;
}