import { notFound } from "next/navigation";
import { updateInventoryAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getInventoryItem, listSpareParts } from "@/lib/commercial";
import { listProducts } from "@/lib/records";

export default async function EditInventoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [item, products, parts] = await Promise.all([getInventoryItem(id), listProducts(), listSpareParts()]);
  if (!item) notFound();
  return (
    <>
      <PageHeader title="Edit inventory" />
      <ErrorBanner message={error} />
      <form className="form" action={updateInventoryAction.bind(null, item.id)}>
        <label>
          Kind
          <select name="item_kind" required defaultValue={item.item_kind}>
            <option value="product">Product</option>
            <option value="spare_part">Spare part</option>
          </select>
        </label>
        <label>
          Product
          <select name="product_id" defaultValue={item.product_id ?? ""}>
            <option value="">None</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.model_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Spare part
          <select name="spare_part_id" defaultValue={item.spare_part_id ?? ""}>
            <option value="">None</option>
            {parts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.name} ({part.part_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity on hand
          <input name="quantity_on_hand" type="number" min="0" step="1" required defaultValue={item.quantity_on_hand} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
