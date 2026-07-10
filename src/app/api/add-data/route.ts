import CheckBody from "@/app/api-helper/CheckBody";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        console.log(body);

        CheckBody(body);

        return NextResponse.json({ message: "ok" });
    }
    catch (error) {
        console.error(error);
        return NextResponse.json({ message: error }, { status: 400 });
    }
}