import { timingSafeEqual } from "node:crypto";

export function deviceApiSecretConfigured(): boolean {
  return (process.env.DEVICE_API_SECRET?.trim() ?? "") !== "";
}

export function deviceApiAuthorized(request: Request): boolean {
  const expected = process.env.DEVICE_API_SECRET?.trim() ?? "";
  if (expected === "") return false;
  const header = request.headers.get("authorization") ?? "";
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  const provided = bearer || (request.headers.get("x-device-api-secret") ?? "").trim();
  const left = Buffer.from(provided);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
