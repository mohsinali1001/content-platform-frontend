import { useState } from 'react';
import { subscriptionApi } from '../api';
import { ErrorBox, Loading } from '../components/ui';
import { useAuth } from '../context/auth';
import { useFetch } from '../hooks/useFetch';
import { formatDate } from '../utils';

const PLANS = [
  { id: 'free', name: 'Free', points: ['All free articles', 'Previews of Premium articles'] },
  { id: 'premium', name: 'Premium', points: ['All free articles', 'Every Premium article in full'] },
];

export default function Account() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useFetch(subscriptionApi.me, 'subscription');
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [failure, setFailure] = useState(null);

  const upgrade = async () => {
    setBusy(true);
    setFailure(null);
    try {
      await subscriptionApi.upgrade();
      setNotice('You’re now a Premium member. This was a demo, so no payment was taken.');
      reload();
    } catch (problem) {
      setFailure(problem);
    }
    setBusy(false);
    setConfirming(false);
  };

  const sub = data?.subscription;
  const current = sub?.isPremiumActive ? 'premium' : 'free';

  return (
    <>
      <h1 className="font-serif text-4xl font-semibold">My account</h1>
      <p className="mt-2 text-muted">{user.name}, {user.email}</p>
      {notice && <p role="status" className="mt-4 rounded-md bg-teal/10 p-4 text-teal">{notice}</p>}
      {loading && <Loading />}
      <ErrorBox error={error} onRetry={reload} />
      <ErrorBox error={failure} />
      {sub && (
        <>
          <dl className="mt-6 grid grid-cols-2 gap-y-2 border-y border-rule py-4 sm:max-w-md">
            <dt className="text-muted">Current plan</dt><dd className="font-medium capitalize">{current}</dd>
            <dt className="text-muted">Status</dt><dd className="font-medium capitalize">{sub.status}</dd>
            {sub.plan === 'premium' && sub.endDate && (
              <><dt className="text-muted">{sub.isPremiumActive ? 'Expires' : 'Ended'}</dt><dd className="font-medium">{formatDate(sub.endDate)}</dd></>
            )}
          </dl>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PLANS.map((plan) => (
              <section key={plan.id} className={`rounded-md border p-5 ${current === plan.id ? 'border-2 border-teal' : 'border-rule'}`}>
                <h2 className="font-serif text-2xl font-semibold">{plan.name}{current === plan.id && <span className="ml-2 font-sans text-sm text-teal">Your plan</span>}</h2>
                <ul className="mt-3 list-disc pl-5">{plan.points.map((point) => <li key={point}>{point}</li>)}</ul>
                {plan.id === 'premium' && !sub.isPremiumActive && !confirming && (
                  <button type="button" className="btn mt-4" onClick={() => setConfirming(true)}>Upgrade to Premium</button>
                )}
                {plan.id === 'premium' && confirming && (
                  <div className="mt-4">
                    <p className="text-sm">This is a demonstration. No payment or card details are needed. Premium lasts {sub.durationDays} days.</p>
                    <div className="mt-3 flex gap-2">
                      <button type="button" className="btn" disabled={busy} onClick={upgrade}>Confirm upgrade</button>
                      <button type="button" className="btn-quiet" disabled={busy} onClick={() => setConfirming(false)}>Cancel</button>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </>
      )}
    </>
  );
}
