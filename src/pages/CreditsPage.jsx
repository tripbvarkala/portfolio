import { picks } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';
import Layout from '../components/Layout';

export default function CreditsPage() {
  usePageMeta({
    title: 'Photo credits | Trip B Varkala',
    desc: 'Sources and licences for temporary photos and video.',
    path: '/credits/',
    robots: 'noindex, follow',
  });

  return (
    <Layout service="general" button="Plan Your Trip">
      <section className="wrap block credits">
        <h1 className="title">Photo credits</h1>
        <p className="muted">
          Temporary media from Wikimedia Commons, cropped for display. Replace with your own before or after launch.
        </p>
        <ul>
          {Object.entries(picks).map(([key, p]) => (
            <li key={key}>
              <a href={p.page} target="_blank" rel="noopener">
                {p.title}
              </a>{' '}
              by {p.credit} ({p.licence})
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
