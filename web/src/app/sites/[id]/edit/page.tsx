import { notFound } from "next/navigation";
import { updateSiteAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getSite, listCustomers } from "@/lib/records";

export default async function EditSitePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const [site, customers] = await Promise.all([getSite(id), listCustomers()]);
  if (!site) notFound();
  const action = updateSiteAction.bind(null, site.id);

  return (
    <>
      <PageHeader title={`Edit ${site.name}`} />
      <ErrorBanner message={error} />
      <form className="form" action={action}>
        <label>
          Customer
          <select name="customer_id" required defaultValue={site.customer_id}>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Name
          <input name="name" required defaultValue={site.name} />
        </label>
        <label>
          Address
          <input name="address" required defaultValue={site.address} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
