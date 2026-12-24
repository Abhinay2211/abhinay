import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { costHref, getCostEntry } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function CostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cost = await getCostEntry(id);
  if (!cost) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          Cost {formatMoney(cost.amount)}
          <SampleBadge show={cost.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/costs/${cost.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/costs">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Amount</span>
          <span>{formatMoney(cost.amount)}</span>
        </div>
        <div>
          <span className="muted">Incurred</span>
          <span>{formatDate(cost.incurred_on)}</span>
        </div>
        <div>
          <span className="muted">Related</span>
          <Link href={costHref(cost.related_kind, cost.related_id)}>{cost.related_kind}</Link>
        </div>
      </div>
    </>
  );
}
