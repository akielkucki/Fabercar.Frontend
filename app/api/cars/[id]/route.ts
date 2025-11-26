import { NextResponse } from "next/server";
import {getCarById} from "@/lib/requests";

export async function GET(_: Request, { params }: { params: { id: string } }) {
    const {id} = await params;
    const car = await getCarById(Number(id));
    console.log({
        found: car !== undefined,

    })
    return car ? NextResponse.json(car)
        : NextResponse.json({ error: "Not found" }, { status: 404 });
}

// export async function PUT(req: Request, { params }: { params: { id: string } }) {
//     const body = await req.json();
//     const updated = await database.updateCar(params.id, body);
//     return NextResponse.json(updated);
// }
//
// export async function DELETE(_: Request, { params }: { params: { id: string } }) {
//     await database.deleteCar(params.id);
//     return NextResponse.json({ success: true });
// }
