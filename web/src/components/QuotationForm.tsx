import { toDateInput } from "@/lib/form";
import type { Customer, Product, QuotationLine, QuotationListRow } from "@/lib/types";

export function QuotationForm({
  action,
  customers,
  products,
  quotation,
  lines,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  customers: Customer[];
  products: Product[];
  quotation?: QuotationListRow;
  lines?: QuotationLine[];
  submitLabel: string;
}) {
  const slots = [0, 1, 2];
  return (
    <form className="form" action={action}>
      <label>
        Customer
        <select name="customer_id" required defaultValue={quotation?.customer_id ?? ""}>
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
        Quoted on
        <input name="quoted_on" type="date" required defaultValue={quotation ? toDateInput(quotation.quoted_on) : ""} />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={quotation?.status ?? "draft"}>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="accepted">Accepted</option>
          <option value="declined">Declined</option>
        </select>
      </label>
      <p>Lines</p>
      {slots.map((index) => {
        const line = lines?.[index];
        return (
          <div key={index} className="line-slot">
            <label>
              Product {index + 1}
              <select name={`line_product_${index + 1}`} defaultValue={line?.product_id ?? ""}>
                <option value="">{index === 0 ? "Select product" : "None"}</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} ({product.model_code})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Quantity
              <input name={`line_quantity_${index + 1}`} type="number" min="1" step="1" defaultValue={line?.quantity ?? ""} />
            </label>
            <label>
              Unit price
              <input
                name={`line_unit_price_${index + 1}`}
                type="number"
                min="0"
                step="0.01"
                defaultValue={line ? String(line.unit_price) : ""}
              />
            </label>
          </div>
        );
      })}
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
