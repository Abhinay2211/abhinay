import { createInventoryAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listSpareParts } from "@/lib/commercial";
import { listProducts } from "@/lib/records";

export default async function NewInventoryPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const [products, parts] = await Promise.all([listProducts(), listSpareParts()]);
  return (
    <>
      <PageHeader title="Add inventory" />
      <ErrorBanner message={error} />
      <form className="form" action={createInventoryAction}>
        <label>
          Kind
          <select name="item_kind" required defaultValue="product">
            <option value="product">Product</option>
            <option value="spare_part">Spare part</option>
          </select>
        </label>
        <label>
          Product
          <select name="product_id" defaultValue="">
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
          <select name="spare_part_id" defaultValue="">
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
          <input name="quantity_on_hand" type="number" min="0" step="1" required />
        </label>
        <button type="submit">Save inventory</button>
      </form>
    </>
  );
}
