import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { getPriceListItem } from "@/lib/commercial";
import { formatDate, formatMoney } from "@/lib/form";

export default async function PriceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getPriceListItem(id);
  if (!item) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {item.product_name}
          <SampleBadge show={item.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/price-list/${item.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/price-list">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Product</span>
          <Link href={`/products/${item.product_id}`}>
            {item.product_name} ({item.model_code})
          </Link>
        </div>
        <div>
          <span className="muted">Unit price</span>
          <span>{formatMoney(item.unit_price, item.currency)}</span>
        </div>
        <div>
          <span className="muted">Effective from</span>
          <span>{formatDate(item.effective_from)}</span>
        </div>
      </div>
    </>
  );
}
