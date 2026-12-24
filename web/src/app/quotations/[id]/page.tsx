import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { getQuotation, listCostsForRelated, listQuotationLines } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function QuotationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const quotation = await getQuotation(id);
  if (!quotation) notFound();
  const [lines, costs] = await Promise.all([listQuotationLines(id), listCostsForRelated("quotation", id)]);
  return (
    <>
      <div className="page-header">
        <h1>
          Quotation {quotation.customer_name}
          <SampleBadge show={quotation.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/quotations/${quotation.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/quotations">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Customer</span>
          <Link href={`/customers/${quotation.customer_id}`}>{quotation.customer_name}</Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={quotation.status} />
        </div>
        <div>
          <span className="muted">Quoted</span>
          <span>{formatDate(quotation.quoted_on)}</span>
        </div>
        <div>
          <span className="muted">Total</span>
          <span>{formatMoney(quotation.total)}</span>
        </div>
      </div>
      <h2>Lines</h2>
      {lines.length === 0 ? (
        <p className="muted">No lines on this quotation.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Line total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.id}>
                <td>
                  <Link href={`/products/${line.product_id}`}>
                    {line.product_name} ({line.model_code})
                  </Link>
                </td>
                <td>{line.quantity}</td>
                <td>{formatMoney(line.unit_price)}</td>
                <td>{formatMoney(Number(line.quantity) * Number(line.unit_price))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Costs</h2>
      {costs.length === 0 ? (
        <p className="muted">No costs recorded for this quotation.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Incurred</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.id}>
                <td>
                  <Link href={`/costs/${cost.id}`}>{formatMoney(cost.amount)}</Link>
                  <SampleBadge show={cost.is_sample} />
                </td>
                <td>{formatDate(cost.incurred_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
