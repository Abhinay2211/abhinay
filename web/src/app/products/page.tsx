import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SampleBadge } from "@/components/SampleBadge";
import { listProducts } from "@/lib/records";

export default async function ProductsPage() {
  const products = await listProducts();
  return (
    <>
      <PageHeader title="Products" actionHref="/products/new" actionLabel="Add product" />
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records.
      </p>
      {products.length === 0 ? (
        <p className="muted">No products yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Model code</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <Link href={`/products/${product.id}`}>{product.name}</Link>
                  <SampleBadge show={product.is_sample} />
                </td>
                <td>{product.model_code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
