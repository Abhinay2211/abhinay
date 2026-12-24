export function StatusBadge({ value }: { value: string }) {
  return <span className={`badge status-${value}`}>{value.replaceAll("_", " ")}</span>;
}
