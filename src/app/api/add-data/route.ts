import AddData from "@/app/api-helper/AddData";
import CheckBody from "@/app/api-helper/CheckBody";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        console.log(body);

        CheckBody(body);

        await AddData(body.city1, body.city2, body.yearDifference);

        return NextResponse.json({ message: "ok" }, { status: 201 });
    }
    catch (error) {
        console.error(error);
        return NextResponse.json({ message: error }, { status: 400 });
    }
}