import { createSparePartAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";

export default async function NewSparePartPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <>
      <PageHeader title="Add spare part" />
      <ErrorBanner message={error} />
      <form className="form" action={createSparePartAction}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Part code
          <input name="part_code" required />
        </label>
        <button type="submit">Save spare part</button>
      </form>
    </>
  );
}
