import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listInventory } from "@/lib/commercial";

export default async function InventoryPage() {
  const items = await listInventory();
  return (
    <>
      <PageHeader title="Inventory" actionHref="/inventory/new" actionLabel="Add inventory" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {items.length === 0 ? (
        <p className="muted">No inventory rows yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Kind</th>
              <th>On hand</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <Link href={`/inventory/${item.id}`}>
                    {item.item_name} ({item.item_code})
                  </Link>
                  <SampleBadge show={item.is_sample} />
                </td>
                <td>{item.item_kind === "product" ? "Product" : "Spare part"}</td>
                <td>{item.quantity_on_hand}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
