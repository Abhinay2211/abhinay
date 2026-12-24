import { notFound } from "next/navigation";
import { updatePurchaseAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getPurchase, listSpareParts } from "@/lib/commercial";
import { toDateInput } from "@/lib/form";

export default async function EditPurchasePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [purchase, parts] = await Promise.all([getPurchase(id), listSpareParts()]);
  if (!purchase) notFound();
  return (
    <>
      <PageHeader title="Edit purchase" />
      <ErrorBanner message={error} />
      <form className="form" action={updatePurchaseAction.bind(null, purchase.id)}>
        <label>
          Supplier
          <input name="supplier_name" required defaultValue={purchase.supplier_name} />
        </label>
        <label>
          Reference code
          <input name="reference_code" required defaultValue={purchase.reference_code} />
        </label>
        <label>
          Purchased on
          <input name="purchased_on" type="date" required defaultValue={toDateInput(purchase.purchased_on)} />
        </label>
        <label>
          Spare part
          <select name="spare_part_id" defaultValue={purchase.spare_part_id ?? ""}>
            <option value="">None</option>
            {parts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.name} ({part.part_code})
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
