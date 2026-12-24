import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { listQuotations } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function QuotationsPage() {
  const quotations = await listQuotations();
  return (
    <>
      <PageHeader title="Quotations" actionHref="/quotations/new" actionLabel="Add quotation" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {quotations.length === 0 ? (
        <p className="muted">No quotations yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Status</th>
              <th>Quoted</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((quotation) => (
              <tr key={quotation.id}>
                <td>
                  <Link href={`/quotations/${quotation.id}`}>{quotation.customer_name}</Link>
                  <SampleBadge show={quotation.is_sample} />
                </td>
                <td>
                  <StatusBadge value={quotation.status} />
                </td>
                <td>{formatDate(quotation.quoted_on)}</td>
                <td>{formatMoney(quotation.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
