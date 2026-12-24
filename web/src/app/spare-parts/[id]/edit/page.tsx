import { notFound } from "next/navigation";
import { updateSparePartAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getSparePart } from "@/lib/commercial";

export default async function EditSparePartPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const part = await getSparePart(id);
  if (!part) notFound();
  return (
    <>
      <PageHeader title="Edit spare part" />
      <ErrorBanner message={error} />
      <form className="form" action={updateSparePartAction.bind(null, part.id)}>
        <label>
          Name
          <input name="name" required defaultValue={part.name} />
        </label>
        <label>
          Part code
          <input name="part_code" required defaultValue={part.part_code} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
