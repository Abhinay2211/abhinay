export function ErrorBanner({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="error-banner">{message}</p>;
}
