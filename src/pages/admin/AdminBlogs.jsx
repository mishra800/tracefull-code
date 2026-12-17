import { blogAPI } from '../../services/api';
import SEO from '../../components/SEO';
import AdminContentList from './AdminContentList';
import { useAdminItems, resolveImage, stripHtml, formatDate } from './useAdminItems';

const getBlogImage = (blog) => resolveImage(blog.image1) || blog.image1_url || blog.hero_image_link || null;

export default function AdminBlogs() {
  const { items, loading, error, reload, remove } = useAdminItems(blogAPI, 'blog posts');

  return (
    <>
      <SEO title="Manage Blogs | Trace Admin" description="Manage blog posts for the Trace Network & Engineering website." />
      <AdminContentList
        section="blogs"
        title="Blog posts"
        icon="fa-pen-nib"
        noun={['blog post', 'blog posts']}
        items={items}
        loading={loading}
        error={error}
        onRetry={reload}
        createTo="/admin/blogs/create"
        createLabel="New blog post"
        searchPlaceholder="Search by title, author or content"
        getSearchText={(b) => `${b.title} ${b.author || ''} ${stripHtml(b.content)}`}
        getImage={getBlogImage}
        getExcerpt={(b) => stripHtml(b.content).slice(0, 180)}
        getMeta={(b) => [
          { icon: 'fa-calendar', text: formatDate(b.created_at) },
          b.author && { icon: 'fa-user', text: b.author },
        ]}
        editTo={(b) => `/admin/blogs/edit/${b.id}`}
        getView={(b) => ({ href: `/view-blog/${b.slug || b.id}`, label: 'View' })}
        onDelete={remove}
      />
    </>
  );
}
