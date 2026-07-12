import { db } from "../firebase/admin";

export default async function GetData() {
    const snapshot = await db.collectionGroup('months')
        .where('year', '==', 2026)
        .where('month', '==', 7)
        .get();

    const cityScores: Record<string, number> = {};
    const cityVotes: Record<string, number> = {};

    snapshot.docs.forEach((item) => {
        const data = item.data();
        const pairId = item.ref.parent.parent?.id;
        if (!pairId) return;

        const [cityA, cityB] = pairId.split("___");
        const avgDiff = data.totalDifference / data.totalVotes;

        /* CityA */
        cityScores[cityA] = (cityScores[cityA] || 0) + avgDiff;
        cityVotes[cityA] = (cityVotes[cityA] || 0) + 1;

        /* CityB */
        cityScores[cityB] = (cityScores[cityB] || 0) - avgDiff;
        cityVotes[cityB] = (cityVotes[cityB] || 0) + 1;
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

    const currentYear = (new Date()).getFullYear();

    const cityYears: Record<string, number> = {};
    cities.forEach(city => {
        const deviation = cityScoreResults[city] - countryAvg;
        cityYears[city] = Math.round(currentYear + deviation);
    });

    return cityYears;
}