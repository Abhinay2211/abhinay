import { notFound } from "next/navigation";
import { updateFirmwareReleaseAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { toDateInput } from "@/lib/form";
import { listProducts } from "@/lib/records";
import { getFirmwareRelease } from "@/lib/technical";

export default async function EditFirmwarePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [release, products] = await Promise.all([getFirmwareRelease(id), listProducts()]);
  if (!release) notFound();
  return (
    <>
      <PageHeader title="Edit firmware release" />
      <ErrorBanner message={error} />
      <form className="form" action={updateFirmwareReleaseAction.bind(null, release.id)}>
        <label>
          Product
          <select name="product_id" required defaultValue={release.product_id}>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.model_code})
              </option>
            ))}
          </select>
        </label>
        <label>
          Version
          <input name="version" required defaultValue={release.version} />
        </label>
        <label>
          Released on
          <input name="released_on" type="date" required defaultValue={toDateInput(release.released_on)} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
