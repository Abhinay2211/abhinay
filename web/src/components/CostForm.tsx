import { toDateInput } from "@/lib/form";
import type { CostEntry, CostRelatedKind } from "@/lib/types";

export function CostForm({
  action,
  options,
  cost,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  options: { kind: CostRelatedKind; id: string; label: string }[];
  cost?: CostEntry;
  submitLabel: string;
}) {
  const selected = cost ? `${cost.related_kind}:${cost.related_id}` : "";
  return (
    <form className="form" action={action}>
      <label>
        Related record
        <select name="related" required defaultValue={selected}>
          <option value="" disabled>
            Select record
          </option>
          {options.map((option) => (
            <option key={`${option.kind}:${option.id}`} value={`${option.kind}:${option.id}`}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Amount
        <input name="amount" type="number" min="0" step="0.01" required defaultValue={cost ? String(cost.amount) : ""} />
      </label>
      <label>
        Incurred on
        <input name="incurred_on" type="date" required defaultValue={cost ? toDateInput(cost.incurred_on) : ""} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
