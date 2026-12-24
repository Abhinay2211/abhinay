import { notFound } from "next/navigation";
import { updatePriceListAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getPriceListItem } from "@/lib/commercial";
import { toDateInput } from "@/lib/form";
import { listProducts } from "@/lib/records";

export default async function EditPricePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [item, products] = await Promise.all([getPriceListItem(id), listProducts()]);
  if (!item) notFound();
  return (
    <>
      <PageHeader title="Edit price" />
      <ErrorBanner message={error} />
      <form className="form" action={updatePriceListAction.bind(null, item.id)}>
        <label>
          Product
          <select name="product_id" required defaultValue={item.product_id}>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.model_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Unit price
          <input name="unit_price" type="number" min="0" step="0.01" required defaultValue={String(item.unit_price)} />
        </label>
        <label>
          Currency
          <input name="currency" required defaultValue={item.currency} />
        </label>
        <label>
          Effective from
          <input name="effective_from" type="date" required defaultValue={toDateInput(item.effective_from)} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
