import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { adminApi } from '../../api';
import Pagination from '../../components/Pagination';
import { AccessLabel, Empty, ErrorBox, Loading } from '../../components/ui';
import { useFetch } from '../../hooks/useFetch';
import { formatDate } from '../../utils';

export default function Dashboard() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get('page')) || 1;
  const { data, error, loading, reload } = useFetch(() => adminApi.list({ page, limit: 10 }), `admin:${page}`);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(null);

  const run = async (action) => {
    setBusy(true);
    setFailure(null);
    try {
      await action();
      reload();
    } catch (problem) {
      setFailure(problem);
    }
    setBusy(false);
    setDeleting(null);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-4xl font-semibold">Dashboard</h1>
        <Link className="btn" to="/admin/new">New article</Link>
      </div>
      <ErrorBox error={error} onRetry={reload} />
      <ErrorBox error={failure} />
      {loading && <Loading />}
      {data?.items.length === 0 && <div className="mt-8"><Empty>No articles here. Create one with “New article”.</Empty></div>}
      <ul className="mt-4">
        {data?.items.map((article) => (
          <li key={article._id} className="border-b border-rule py-4">
            <h2 className="font-serif text-2xl font-semibold break-words">{article.title}</h2>
            <p className="flex flex-wrap gap-x-4 text-sm text-muted">
              <span className="font-medium capitalize text-ink">{article.status}</span>
              <AccessLabel level={article.accessLevel} />
              <span>{article.category}</span>
              <span>{formatDate(article.createdAt)}</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {deleting === article._id ? (
                <>
                  <span className="text-sm">Delete this article permanently?</span>
                  <button type="button" className="btn !bg-red-700" disabled={busy} onClick={() => run(() => adminApi.remove(article._id))}>Delete article</button>
                  <button type="button" className="btn-quiet" onClick={() => setDeleting(null)}>Keep it</button>
                </>
              ) : (
                <>
                  <Link className="btn-quiet" to={`/admin/edit/${article._id}`}>Edit</Link>
                  <button type="button" className="btn-quiet" disabled={busy} onClick={() => run(() => adminApi.setStatus(article._id, article.status === 'published' ? 'draft' : 'published'))}>
                    {article.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button type="button" className="btn-quiet text-red-700" onClick={() => setDeleting(article._id)}>Delete</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      {data && <Pagination {...data.pagination} onChange={(next) => setParams({ page: String(next) })} />}
    </>
  );
}
