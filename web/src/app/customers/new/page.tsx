import { createCustomerAction } from "@/app/actions";
import { ErrorBanner } from "@/components/ErrorBanner";
import { PageHeader } from "@/components/PageHeader";

export default async function NewCustomerPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <>
      <PageHeader title="Add customer" />
      <ErrorBanner message={error} />
      <form className="form" action={createCustomerAction}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Contact name
          <input name="contact_name" />
        </label>
        <label>
          Contact email
          <input name="contact_email" type="email" />
        </label>
        <label>
          Contact phone
          <input name="contact_phone" />
        </label>
        <button type="submit">Save customer</button>
      </form>
    </>
  );
}
