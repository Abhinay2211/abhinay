import { notFound } from "next/navigation";
import { updateCustomerAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";
import { getCustomer } from "@/lib/records";

export default async function EditCustomerPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const customer = await getCustomer(id);
  if (!customer) notFound();
  const action = updateCustomerAction.bind(null, customer.id);

  return (
    <>
      <PageHeader title={`Edit ${customer.name}`} />
      <ErrorBanner message={error} />
      <form className="form" action={action}>
        <label>
          Name
          <input name="name" required defaultValue={customer.name} />
        </label>
        <label>
          Contact name
          <input name="contact_name" defaultValue={customer.contact_name ?? ""} />
        </label>
        <label>
          Contact email
          <input name="contact_email" type="email" defaultValue={customer.contact_email ?? ""} />
        </label>
        <label>
          Contact phone
          <input name="contact_phone" defaultValue={customer.contact_phone ?? ""} />
        </label>
        <button type="submit">Save changes</button>
      </form>
    </>
  );
}
