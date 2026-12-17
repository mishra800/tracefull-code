import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { getPageSchema } from '../config/schema';

/*
 * Outputs the page-level JSON-LD for the current route (see config/schema.js).
 * The global Organization + WebSite schema is static in index.html.
 */
export default function StructuredData() {
  const { pathname } = useLocation();
  const schema = getPageSchema(pathname);
  if (!schema) return null;

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
