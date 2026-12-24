import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listDeviceComponents } from "@/lib/commercial";

export default async function ComponentsPage() {
  const components = await listDeviceComponents();
  return (
    <>
      <PageHeader title="Device components" actionHref="/components/new" actionLabel="Add component" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {components.length === 0 ? (
        <p className="muted">No device components yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Spare part</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {components.map((component) => (
              <tr key={component.id}>
                <td>
                  <Link href={`/components/${component.id}`}>{component.serial_number}</Link>
                  <SampleBadge show={component.is_sample} />
                </td>
                <td>
                  {component.part_name} ({component.part_code})
                </td>
                <td>{component.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
