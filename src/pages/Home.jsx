import { Link, useNavigate } from 'react-router';
import { articleApi } from '../api';
import ArticleCard from '../components/ArticleCard';
import { Empty, ErrorBox, Loading } from '../components/ui';
import { useFetch } from '../hooks/useFetch';

export default function Home() {
  const navigate = useNavigate();
  const latest = useFetch(() => articleApi.list({ limit: 6 }), 'home');
  const categories = useFetch(articleApi.categories, 'categories');

  const search = (event) => {
    event.preventDefault();
    const term = new FormData(event.target).get('search').trim();
    navigate(term ? `/articles?search=${encodeURIComponent(term)}` : '/articles');
  };

  return (
    <>
      <form onSubmit={search} role="search" className="flex gap-2">
        <input name="search" aria-label="Search articles" placeholder="Search articles" className="field !mt-0" />
        <button className="btn">Search</button>
      </form>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Categories">
        {categories.data?.categories.map((name) => (
          <li key={name}><Link className="btn-quiet" to={`/articles?category=${encodeURIComponent(name)}`}>{name}</Link></li>
        ))}
      </ul>
      {latest.loading && <Loading />}
      <ErrorBox error={latest.error} onRetry={latest.reload} />
      {latest.data?.items.length === 0 && <div className="mt-8"><Empty>No articles have been published yet.</Empty></div>}
      {latest.data?.items.map((article, i) => <ArticleCard key={article._id} article={article} featured={i === 0} />)}
      {latest.data?.pagination.totalPages > 1 && <Link to="/articles" className="btn mt-6">See all articles</Link>}
    </>
  );
}
