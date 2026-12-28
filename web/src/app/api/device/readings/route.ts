import { NextResponse } from "next/server";
import { deviceApiAuthorized, deviceApiSecretConfigured } from "@/lib/device-api";
import { recordDeviceReadingBySerial } from "@/lib/technical";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!deviceApiSecretConfigured()) {
    return NextResponse.json({ error: "DEVICE_API_SECRET is not set." }, { status: 503 });
  }
  if (!deviceApiAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be JSON." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const serial = String(payload.serial_number ?? "").trim();
  const metric = String(payload.metric ?? "").trim();
  const value = String(payload.value ?? "").trim();
  const recordedAt = String(payload.recorded_at ?? "").trim() || new Date().toISOString();
  if (serial === "" || metric === "" || value === "") {
    return NextResponse.json({ error: "serial_number, metric, and value are required." }, { status: 400 });
  }

  try {
    const id = await recordDeviceReadingBySerial({
      serial_number: serial,
      recorded_at: recordedAt,
      metric,
      value,
    });
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not record reading.";
    const status = message === "Device not found." ? 404 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
