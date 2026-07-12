import GetData from "@/app/api-helper/GetData";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const results: Record<string, { year: number, votes: number }> = await GetData();
        if (Object.keys(results).length === 0)
            return NextResponse.json({ message: "no-data", success: true, results }, { status: 200 });

        return NextResponse.json({
            success: true,
            results: results
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "calculation-error" }, { status: 500 });
    }
}