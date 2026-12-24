export function SampleBadge({ show }: { show: boolean }) {
  if (!show) return null;
  return <span className="badge sample">Sample</span>;
}
