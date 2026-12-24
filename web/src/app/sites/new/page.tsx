import { createSiteAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { listCustomers } from "@/lib/records";

export default async function NewSitePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const customers = await listCustomers();
  return (
    <>
      <PageHeader title="Add site" />
      <ErrorBanner message={error} />
      {customers.length === 0 ? (
        <p className="muted">Add a customer before creating a site.</p>
      ) : (
        <form className="form" action={createSiteAction}>
          <label>
            Customer
            <select name="customer_id" required defaultValue="">
              <option value="" disabled>
                Select customer
              </option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Address
            <input name="address" required />
          </label>
          <button type="submit">Save site</button>
        </form>
      )}
    </>
  );
}
