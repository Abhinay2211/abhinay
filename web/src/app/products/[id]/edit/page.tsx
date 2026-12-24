import { notFound } from "next/navigation";
import { updateProductAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getProduct } from "@/lib/records";

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const product = await getProduct(id);
  if (!product) notFound();
  const action = updateProductAction.bind(null, product.id);

  return (
    <>
      <PageHeader title={`Edit ${product.name}`} />
      <ErrorBanner message={error} />
      <form className="form" action={action}>
        <label>
          Name
          <input name="name" required defaultValue={product.name} />
        </label>
        <label>
          Model code
          <input name="model_code" required defaultValue={product.model_code} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
