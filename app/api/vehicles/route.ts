import { fetchVehicles } from "@/app/lib/vehicles";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const vehicles = await fetchVehicles();
    return NextResponse.json({ data: vehicles });
  } catch (err) {
    console.error("[GET /api/vehicles]", err);
    return NextResponse.json(
      { error: "Failed to fetch vehicles" },
      { status: 500 }
    );
  }
}
