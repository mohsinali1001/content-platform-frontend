import { Link } from 'react-router';
import { AccessLabel } from './ui';
import { formatDate } from '../utils';

export default function ArticleCard({ article, featured = false }) {
  return (
    <article className={`border-b border-rule py-7 ${featured ? '' : 'flex gap-5'}`}>
      {article.coverImage && (
        <img
          src={article.coverImage}
          alt=""
          className={featured ? 'mb-5 aspect-[2/1] w-full rounded object-cover' : 'order-last h-24 w-24 shrink-0 rounded object-cover sm:h-28 sm:w-40'}
        />
      )}
      <div className="min-w-0 flex-1">
        <h2 className={`font-serif font-semibold leading-tight break-words ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>
          <Link to={`/articles/${article.slug}`} className="hover:text-teal">{article.title}</Link>
        </h2>
        <p className="mt-2 text-muted">{article.description}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 text-sm text-muted">
          <AccessLabel level={article.accessLevel} />
          <Link to={`/articles?category=${encodeURIComponent(article.category)}`} className="underline">{article.category}</Link>
          <span>{formatDate(article.createdAt)}</span>
        </p>
      </div>
    </article>
  );
}
