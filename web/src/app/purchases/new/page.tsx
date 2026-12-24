import { createPurchaseAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listSpareParts } from "@/lib/commercial";

export default async function NewPurchasePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const parts = await listSpareParts();
  return (
    <>
      <PageHeader title="Add purchase" />
      <ErrorBanner message={error} />
      <form className="form" action={createPurchaseAction}>
        <label>
          Supplier
          <input name="supplier_name" required />
        </label>
        <label>
          Reference code
          <input name="reference_code" required />
        </label>
        <label>
          Purchased on
          <input name="purchased_on" type="date" required />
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
        <button type="submit">Save purchase</button>
      </form>
    </>
  );
}
