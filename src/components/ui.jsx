export const Loading = () => <p role="status" className="py-12 text-center text-muted">Loading…</p>;

export const Empty = ({ children }) => (
  <p className="rounded-md border border-dashed border-rule py-12 text-center text-muted">{children}</p>
);

export function ErrorBox({ error, onRetry }) {
  if (!error) return null;
  return (
    <div role="alert" className="my-4 rounded-md border border-red-300 bg-red-50 p-4 text-red-800">
      <p>{error.message}</p>
      {error.errors && (
        <ul className="mt-1 list-disc pl-5 text-sm">
          {Object.entries(error.errors).map(([field, message]) => <li key={field}>{field}: {message}</li>)}
        </ul>
      )}
      {onRetry && <button type="button" className="btn-quiet mt-2" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export const AccessLabel = ({ level }) => (
  <span className={`text-sm font-medium ${level === 'premium' ? 'text-gold' : 'text-teal'}`}>
    {level === 'premium' ? '★ Premium' : 'Free'}
  </span>
);
