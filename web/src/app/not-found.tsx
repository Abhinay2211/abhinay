import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Record not found</h1>
      <p className="muted">That customer, site, product, device, or incident is not in DeviceData.</p>
      <p>
        <Link href="/">Back to overview</Link>
      </p>
    </>
  );
}
