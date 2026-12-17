import { eventAPI } from '../../services/api';
import SEO from '../../components/SEO';
import AdminContentList from './AdminContentList';
import { useAdminItems, resolveImage, stripHtml, formatDate } from './useAdminItems';

const isUpcoming = (event) => event.event_date && new Date(event.event_date) >= new Date(new Date().toDateString());

export default function AdminEvents() {
  const { items, loading, error, reload, remove } = useAdminItems(eventAPI, 'events');
  const upcoming = items.filter(isUpcoming).length;

  return (
    <>
      <SEO title="Manage Events | Trace Admin" description="Manage events for the Trace Network & Engineering website." />
      <AdminContentList
        section="events"
        title="Events"
        subtitle={`${items.length} ${items.length === 1 ? 'event' : 'events'}${upcoming ? ` · ${upcoming} upcoming` : ''}`}
        icon="fa-calendar-alt"
        noun={['event', 'events']}
        items={items}
        loading={loading}
        error={error}
        onRetry={reload}
        createTo="/admin/events/create"
        createLabel="New event"
        searchPlaceholder="Search by title, location or description"
        getSearchText={(e) => `${e.title} ${e.location || ''} ${stripHtml(e.description)}`}
        getImage={(e) => resolveImage(e.image) || e.image_path || null}
        getExcerpt={(e) => stripHtml(e.description).slice(0, 180)}
        getBadge={(e) => (isUpcoming(e) ? 'Upcoming' : null)}
        getMeta={(e) => [
          e.event_date && { icon: 'fa-calendar-day', text: formatDate(e.event_date) },
          e.location && { icon: 'fa-map-marker-alt', text: e.location },
        ]}
        editTo={(e) => `/admin/events/edit/${e.id}`}
        getView={(e) => ({ href: `/view-event/${e.slug || e.id}`, label: 'View' })}
        onDelete={remove}
      />
    </>
  );
}
