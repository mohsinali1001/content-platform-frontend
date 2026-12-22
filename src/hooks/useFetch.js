import { useCallback, useEffect, useState } from 'react';

// Runs `load` whenever `key` changes and ignores responses that arrive late.
export function useFetch(load, key) {
  const [state, setState] = useState({ key: null, data: null, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ key, data, error: null }),
      (error) => active && setState({ key, data: null, error }),
    );
    return () => {
      active = false;
    };
    // `load` is described entirely by `key`.
    // eslint-disable-next-line
  }, [key, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const loading = state.key !== key;
  return { data: loading ? null : state.data, error: loading ? null : state.error, loading, reload };
}
