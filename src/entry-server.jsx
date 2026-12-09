import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { LightboxProvider } from './components/Lightbox';
import { AppRoutes } from './App';

export {
  PRERENDER_ROUTES,
  INDEXABLE_ROUTES,
  getRouteMeta,
  renderHeadTags,
  buildSitemapXml,
} from './data/seo';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <LightboxProvider>
        <AppRoutes />
      </LightboxProvider>
    </StaticRouter>
  );
}
