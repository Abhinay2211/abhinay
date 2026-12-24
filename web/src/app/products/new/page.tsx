import { createProductAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <>
      <PageHeader title="Add product" />
      <ErrorBanner message={error} />
      <form className="form" action={createProductAction}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Model code
          <input name="model_code" required />
        </label>
        <button type="submit">Save product</button>
      </form>
    </>
  );
}
