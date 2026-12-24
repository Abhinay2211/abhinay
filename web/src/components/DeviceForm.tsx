import type { Customer, Device, Product, SiteListRow } from "@/lib/types";

export function DeviceForm({
  action,
  products,
  customers,
  sites,
  device,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  products: Product[];
  customers: Customer[];
  sites: SiteListRow[];
  device?: Device;
  submitLabel: string;
}) {
  return (
    <form className="form" action={action}>
      <label>
        Product
        <select name="product_id" required defaultValue={device?.product_id ?? ""}>
          <option value="" disabled>
            Select product
          </option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} ({product.model_code})
            </option>
          ))}
        </select>
      </label>
      <label>
        Serial number
        <input name="serial_number" required defaultValue={device?.serial_number ?? ""} />
      </label>
      <label>
        Status
        <select name="status" required defaultValue={device?.status ?? "in_stock"}>
          <option value="in_stock">In stock</option>
          <option value="installed">Installed</option>
          <option value="decommissioned">Decommissioned</option>
        </select>
      </label>
      <label>
        Customer
        <select name="customer_id" defaultValue={device?.customer_id ?? ""}>
          <option value="">None</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Site
        <select name="site_id" defaultValue={device?.site_id ?? ""}>
          <option value="">None</option>
          {sites.map((site) => (
            <option key={site.id} value={site.id}>
              {site.customer_name} — {site.name}
            </option>
          ))}
        </select>
      </label>
      <p className="muted">Installed devices need a customer and a site that belongs to that customer. In-stock devices stay unassigned.</p>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
