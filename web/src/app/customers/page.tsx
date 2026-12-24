import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listCustomers } from "@/lib/records";

export default async function CustomersPage() {
  const customers = await listCustomers();
  return (
    <>
      <PageHeader title="Customers" actionHref="/customers/new" actionLabel="Add customer" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {customers.length === 0 ? (
        <p className="muted">No customers yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <Link href={`/customers/${customer.id}`}>{customer.name}</Link>
                  <SampleBadge show={customer.is_sample} />
                </td>
                <td>{customer.contact_name ?? "—"}</td>
                <td>{customer.contact_email ?? "—"}</td>
                <td>{customer.contact_phone ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
