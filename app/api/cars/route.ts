import {NextResponse} from "next/server";
import {ApiResponse, fetchCarsData} from "@/lib/requests";
import {Car} from "@/lib/types";


export async function GET(): Promise<NextResponse<ApiResponse | { error: string }>> {
    try {
        const data = await fetchCarsData();
        const {body, status, code} = data;

        return NextResponse.json({code, status, body});
    } catch (err) {
        console.error("Error fetching cars:", err);
        return NextResponse.json({error: 'failed to fetch cars'}, { status: 500 })
    }
}

