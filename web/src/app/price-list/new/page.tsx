import { createPriceListAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listProducts } from "@/lib/records";

export default async function NewPricePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const products = await listProducts();
  return (
    <>
      <PageHeader title="Add price" />
      <ErrorBanner message={error} />
      <form className="form" action={createPriceListAction}>
        <label>
          Product
          <select name="product_id" required defaultValue="">
            <option value="" disabled>
              Select product
            </option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.model_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Unit price
          <input name="unit_price" type="number" min="0" step="0.01" required />
        </label>
        <label>
          Currency
          <input name="currency" required defaultValue="INR" />
        </label>
        <label>
          Effective from
          <input name="effective_from" type="date" required />
        </label>
        <button type="submit">Save price</button>
      </form>
    </>
  );
}
