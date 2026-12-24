import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { getInventoryItem } from "@/lib/commercial";

export default async function InventoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getInventoryItem(id);
  if (!item) notFound();
  return (
    <>
      <div className="page-header">
        <h1>
          {item.item_name}
          <SampleBadge show={item.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/inventory/${item.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/inventory">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Kind</span>
          <span>{item.item_kind === "product" ? "Product" : "Spare part"}</span>
        </div>
        <div>
          <span className="muted">Item</span>
          {item.product_id ? (
            <Link href={`/products/${item.product_id}`}>
              {item.item_name} ({item.item_code})
            </Link>
          ) : item.spare_part_id ? (
            <Link href={`/spare-parts/${item.spare_part_id}`}>
              {item.item_name} ({item.item_code})
            </Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">On hand</span>
          <span>{item.quantity_on_hand}</span>
        </div>
      </div>
    </>
  );
}
