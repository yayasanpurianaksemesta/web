import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export const NotFoundPage: React.FC = () => (
  <Layout lang="en" footerLineup>
    <section className="ak-notfound">
      <h1 className="caps">Page Not Found</h1>
      <p style={{ maxWidth: '480px', marginBottom: '32px', color: 'rgba(255,255,255,0.8)' }}>
        The page you are looking for does not exist or has been moved. Return to the Anak Kita
        Foundation home page.
      </p>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="green w-button">
          Home (EN)
        </Link>
        <Link to="/in/rumah" className="brown w-button">
          Rumah (ID)
        </Link>
      </div>
    </section>
  </Layout>
);
