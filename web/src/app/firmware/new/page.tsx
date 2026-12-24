import { createFirmwareReleaseAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listProducts } from "@/lib/records";

export default async function NewFirmwarePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const products = await listProducts();
  return (
    <>
      <PageHeader title="Add firmware release" />
      <ErrorBanner message={error} />
      <form className="form" action={createFirmwareReleaseAction}>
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
          Version
          <input name="version" required />
        </label>
        <label>
          Released on
          <input name="released_on" type="date" required />
        </label>
        <button type="submit">Save release</button>
      </form>
    </>
  );
}
