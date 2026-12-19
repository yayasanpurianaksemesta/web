import { Link } from 'react-router-dom';
import { CHECKOUT_PAGES } from '../../server/routes';
import { Layout } from '../components/Layout';
import { PAYPAL_DONATION_URL } from '../links';

const checkoutMessages = {
  '/checkout': 'Choose a donation method on our donation page. Payments are completed with the provider you select.',
  '/paypal-checkout': 'Continue to PayPal to make a donation to Anak Kita Foundation.',
  '/order-confirmation': 'If you completed a donation, check your email or your payment provider for the receipt.',
};

export function CheckoutPage({ path }: { path: (typeof CHECKOUT_PAGES)[number]['path'] }) {
  const title = CHECKOUT_PAGES.find((page) => page.path === path)?.title;

  return (
    <Layout lang="en">
      <section className="ak-status-page">
        <h1 className="caps">{title}</h1>
        <p className="ak-status-message">{checkoutMessages[path]}</p>
        <div className="ak-status-actions">
          {path === '/paypal-checkout' && (
            <a className="green w-button" href={PAYPAL_DONATION_URL}>Continue to PayPal</a>
          )}
          <Link className="green w-button" to="/donate">Donation options</Link>
        </div>
      </section>
    </Layout>
  );
}
