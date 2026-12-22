import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { adminApi } from '../../api';
import Markdown from '../../components/Markdown';
import { ErrorBox, Loading } from '../../components/ui';
import { useFetch } from '../../hooks/useFetch';

const EMPTY = { title: '', description: '', coverImage: '', category: '', tags: [], content: '', accessLevel: 'free', status: 'draft' };

function ArticleForm({ id, initial }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...initial, tags: initial.tags.join(', ') });
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const bind = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const body = { ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) };
    try {
      await (id ? adminApi.update(id, body) : adminApi.create(body));
      navigate('/admin');
    } catch (problem) {
      setError(problem);
      setBusy(false);
      window.scrollTo(0, 0);
    }
  };

  const label = 'block text-sm font-medium';

  return (
    <form onSubmit={save} className="space-y-4">
      <h1 className="font-serif text-4xl font-semibold">{id ? 'Edit article' : 'New article'}</h1>
      <ErrorBox error={error} />
      <label className={label}>Title<input className="field" required maxLength={150} {...bind('title')} /></label>
      <label className={label}>Description<textarea className="field" required maxLength={300} rows={2} {...bind('description')} /></label>
      <label className={label}>Cover image URL (optional)<input className="field" type="url" {...bind('coverImage')} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Category<input className="field" required maxLength={40} {...bind('category')} /></label>
        <label className={label}>Tags, separated by commas<input className="field" {...bind('tags')} /></label>
        <label className={label}>Access level
          <select className="field" {...bind('accessLevel')}><option value="free">Free</option><option value="premium">Premium</option></select>
        </label>
        <label className={label}>Publication status
          <select className="field" {...bind('status')}><option value="draft">Draft</option><option value="published">Published</option></select>
        </label>
      </div>
      <div>
        <div className="flex gap-2">
          {[['Write', false], ['Preview', true]].map(([text, value]) => (
            <button key={text} type="button" aria-pressed={preview === value} className={`btn-quiet ${preview === value ? '!border-teal font-semibold' : ''}`} onClick={() => setPreview(value)}>{text}</button>
          ))}
        </div>
        {preview ? (
          <div className="mt-2 min-h-64 rounded-md border border-rule bg-white p-4"><Markdown>{form.content || 'Nothing to preview yet.'}</Markdown></div>
        ) : (
          <textarea aria-label="Content in Markdown" placeholder="Write the article in Markdown" className="field font-mono !text-sm" rows={16} {...bind('content')} />
        )}
      </div>
      <div className="flex gap-3">
        <button className="btn" disabled={busy}>{form.status === 'published' ? 'Save and publish' : 'Save draft'}</button>
        <Link to="/admin" className="btn-quiet">Cancel</Link>
      </div>
    </form>
  );
}

export default function Editor() {
  const { id } = useParams();
  const { data, error, loading } = useFetch(() => (id ? adminApi.get(id) : Promise.resolve({ article: EMPTY })), id || 'new');
  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} />;
  return <ArticleForm key={id || 'new'} id={id} initial={data.article} />;
}
