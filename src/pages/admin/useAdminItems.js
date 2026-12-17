import { useCallback, useEffect, useState } from 'react';
import { getApiOrigin } from '../../config/api';
import { stripHtml as safeStripHtml } from '../../utils/sanitizeHtml';

// Loads a list from one of the admin APIs (blogAPI / eventAPI / newsAPI) and handles deletes.
export function useAdminItems(api, label) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(
    () =>
      api
        .getAll()
        .then((data) => setItems(Array.isArray(data) ? data : data?.data || []))
        .catch(() => setError(`Couldn't load ${label}. The server may be waking up — try again in a minute.`))
        .finally(() => setLoading(false)),
    [api, label]
  );

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const load = () => {
    setLoading(true);
    setError('');
    fetchItems();
  };

  const remove = async (item) => {
    try {
      await api.delete(item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch {
      setError(`Couldn't delete "${item.title}". Please try again.`);
    }
  };

  return { items, loading, error, reload: load, remove };
}

export function resolveImage(path) {
  if (!path) return null;
  const apiOrigin = getApiOrigin();
  return path.startsWith('http') || path.startsWith('data:') ? path : `${apiOrigin}${path}`;
}

export const stripHtml = safeStripHtml;

export function formatDate(value) {
  return value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
}
