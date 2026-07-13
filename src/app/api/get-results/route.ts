import GetData from "@/app/api-helper/GetData";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const monthId = request.headers.get("month");

        const results: Record<string, { year: number, votes: number }> = await GetData({ monthId: monthId ?? null });
        if (Object.keys(results).length === 0)
            return NextResponse.json({ message: "no-data", success: true, results }, { status: 200 });

        return NextResponse.json({
            success: true,
            results: results
        });

    } catch (error) {
        console.error(error);

        if (error == "not-found")
            return NextResponse.json({ error: "not-found" }, { status: 404 });

        return NextResponse.json({ error: "calculation-error" }, { status: 500 });
    }
}