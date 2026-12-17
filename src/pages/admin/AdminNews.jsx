import { newsAPI } from '../../services/api';
import SEO from '../../components/SEO';
import AdminContentList from './AdminContentList';
import { useAdminItems, resolveImage, formatDate } from './useAdminItems';

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

export default function AdminNews() {
  const { items, loading, error, reload, remove } = useAdminItems(newsAPI, 'news articles');

  return (
    <>
      <SEO title="Manage News | Trace Admin" description="Manage news and press releases for the Trace Network & Engineering website." />
      <AdminContentList
        section="news"
        title="News & press"
        icon="fa-newspaper"
        noun={['news article', 'news articles']}
        items={items}
        loading={loading}
        error={error}
        onRetry={reload}
        createTo="/admin/news/create"
        createLabel="New article"
        searchPlaceholder="Search by title or tag"
        getSearchText={(n) => `${n.title} ${n.tag || ''}`}
        getImage={(n) => resolveImage(n.image)}
        getBadge={(n) => n.tag || 'Press Release'}
        getMeta={(n) => [
          { icon: 'fa-calendar', text: formatDate(n.created_at) },
          n.link && hostOf(n.link) && { icon: 'fa-link', text: hostOf(n.link) },
        ]}
        editTo={(n) => `/admin/news/edit/${n.id}`}
        getView={(n) => (n.link ? { href: n.link, label: 'Open', external: true } : null)}
        onDelete={remove}
      />
    </>
  );
}
