import { Link, useLocation, useParams } from 'react-router';
import { articleApi } from '../api';
import Markdown from '../components/Markdown';
import { AccessLabel, ErrorBox, Loading } from '../components/ui';
import { useAuth } from '../context/auth';
import { useFetch } from '../hooks/useFetch';
import { formatDate } from '../utils';

function Paywall({ reason }) {
  const { pathname } = useLocation();
  return (
    <aside className="mt-2 border-t-2 border-ink pt-6 text-center">
      <h2 className="font-serif text-3xl font-semibold">The rest of this article is for Premium members</h2>
      <p className="mt-2 text-muted">You’re reading a preview. A Premium subscription unlocks the complete article.</p>
      {reason === 'login_required' ? (
        <p className="mt-4 flex justify-center gap-3">
          <Link className="btn" to="/register">Register to upgrade</Link>
          <Link className="btn-quiet" to="/login" state={{ from: pathname }}>Log in</Link>
        </p>
      ) : (
        <Link className="btn mt-4" to="/account">Upgrade to Premium</Link>
      )}
    </aside>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const { user, loading: authLoading } = useAuth();
  // Keyed on the user, so logging in or out fetches again with the right access.
  const { data, error, loading, reload } = useFetch(() => articleApi.get(slug), `${slug}:${user?.id || 'visitor'}`);

  if (loading || authLoading) return <Loading />;
  if (error) return <ErrorBox error={error} onRetry={error.status === 404 ? undefined : reload} />;
  const { article } = data;

  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="font-serif text-4xl leading-tight font-bold break-words sm:text-5xl">{article.title}</h1>
      <p className="mt-3 font-serif text-2xl text-muted">{article.description}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-rule py-3 text-sm text-muted">
        <span>By {article.author?.name || 'Unknown author'}</span>
        <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
        <Link className="underline" to={`/articles?category=${encodeURIComponent(article.category)}`}>{article.category}</Link>
        <AccessLabel level={article.accessLevel} />
      </div>
      {article.coverImage && <img src={article.coverImage} alt="" className="mt-6 w-full rounded" />}
      <div className={`mt-8 ${article.locked ? '[mask-image:linear-gradient(#000_55%,transparent)]' : ''}`}>
        <Markdown>{article.content}</Markdown>
      </div>
      {article.locked && <Paywall reason={article.lockReason} />}
      {article.tags.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-2 text-sm" aria-label="Tags">
          {article.tags.map((tag) => <li key={tag} className="rounded-full bg-rule/60 px-3 py-1">{tag}</li>)}
        </ul>
      )}
    </article>
  );
}
