import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase/admin";

export default async function AddData(city1: string, city2: string, yearDifference: number) {
    await db.collection("comparisons").add({
        sourceCity: city1,
        targetCity: city2,
        yearDifference,
        createdAt: FieldValue.serverTimestamp()
    });
}