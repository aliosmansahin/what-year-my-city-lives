import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase/admin";

export default async function AddData(city1: string, city2: string, yearDifference: number) {
    await db.collection("comparisons").add({
        sourceCity: city1,
        targetCity: city2,
        yearDifference,
        createdAt: FieldValue.serverTimestamp()
    });

    /* Data for city pairs */
    const isOrderStandard = city1 < city2;
    const pairId = isOrderStandard ? `${city1}___${city2}` : `${city2}___${city1}`;
    const valueToAdd = isOrderStandard ? yearDifference : -yearDifference;

    /* Data for months */
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = String(now.getMonth() + 1).padStart(2, "0");
    const monthId = `${currentYear}_${currentMonth}`;

    const pairRef = db.collection("city_pairs").doc(pairId);

    const monthRef = pairRef.collection("months").doc(monthId);

    await pairRef.set({ cityA: isOrderStandard ? city1 : city2, cityB: isOrderStandard ? city2 : city1 }, { merge: true });

    await monthRef.set({
        year: currentYear,
        month: Number(currentMonth),
        totalVotes: FieldValue.increment(1),
        totalDifference: FieldValue.increment(valueToAdd),
        updatedAt: FieldValue.serverTimestamp(),
    }, { merge: true });
}