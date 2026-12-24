import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listComplaints } from "@/lib/service";

export default async function ComplaintsPage() {
  const complaints = await listComplaints();
  return (
    <>
      <PageHeader title="Complaints" actionHref="/complaints/new" actionLabel="Add complaint" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {complaints.length === 0 ? (
        <p className="muted">No complaints yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Opened</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>
                  <Link href={`/complaints/${complaint.id}`}>{complaint.title}</Link>
                  <SampleBadge show={complaint.is_sample} />
                </td>
                <td>{complaint.customer_name}</td>
                <td>
                  <StatusBadge value={complaint.status} />
                </td>
                <td>{formatWhen(complaint.opened_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
