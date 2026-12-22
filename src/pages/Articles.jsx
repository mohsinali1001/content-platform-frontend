import { useSearchParams } from 'react-router';
import { articleApi } from '../api';
import ArticleCard from '../components/ArticleCard';
import Pagination from '../components/Pagination';
import { Empty, ErrorBox, Loading } from '../components/ui';
import { useFetch } from '../hooks/useFetch';

export default function Articles() {
  const [params, setParams] = useSearchParams();
  const search = params.get('search') || '';
  const category = params.get('category') || '';
  const page = Number(params.get('page')) || 1;
  const list = useFetch(() => articleApi.list({ search, category, page }), JSON.stringify([search, category, page]));
  const categories = useFetch(articleApi.categories, 'categories');

  const update = (changes) => {
    const next = { search, category, page: '', ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)));
  };

  return (
    <>
      <h1 className="font-serif text-4xl font-semibold">Articles</h1>
      <form
        key={search}
        role="search"
        className="mt-5 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => { e.preventDefault(); update({ search: new FormData(e.target).get('search').trim() }); }}
      >
        <input name="search" aria-label="Search by title or description" placeholder="Search by title or description" defaultValue={search} className="field !mt-0" />
        <select aria-label="Category" className="field !mt-0 sm:!w-52" value={category} onChange={(e) => update({ category: e.target.value })}>
          <option value="">All categories</option>
          {categories.data?.categories.map((name) => <option key={name}>{name}</option>)}
        </select>
        <button className="btn">Search</button>
      </form>
      {list.loading && <Loading />}
      <ErrorBox error={list.error} onRetry={list.reload} />
      {list.data?.items.length === 0 && (
        <div className="mt-8">
          <Empty>No articles match. <button type="button" className="underline" onClick={() => setParams({})}>Clear filters</button></Empty>
        </div>
      )}
      {list.data?.items.map((article) => <ArticleCard key={article._id} article={article} />)}
      {list.data && <Pagination {...list.data.pagination} onChange={(next) => update({ page: String(next) })} />}
    </>
  );
}
