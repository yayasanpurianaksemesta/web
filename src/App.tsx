import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CHECKOUT_PAGES } from '../server/routes';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BigUmbrellaPage } from './pages/BigUmbrellaPage';
import { OperationRescuePage } from './pages/OperationRescuePage';
import { EvergreenHomePage } from './pages/EvergreenHomePage';
import { SupportMotherPage } from './pages/SupportMotherPage';
import { DonatePage } from './pages/DonatePage';
import { RuSponsorshipPage } from './pages/RuSponsorshipPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CheckoutPage } from './pages/CheckoutPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* English Pages (7) */}
        <Route path="/" element={<HomePage lang="en" />} />
        <Route path="/about" element={<AboutPage lang="en" />} />
        <Route path="/actions/big-umbrella-program" element={<BigUmbrellaPage lang="en" />} />
        <Route path="/actions/operation-rescue" element={<OperationRescuePage lang="en" />} />
        <Route path="/actions/evergreen-home" element={<EvergreenHomePage lang="en" />} />
        <Route path="/actions/support-a-mother" element={<SupportMotherPage lang="en" />} />
        <Route path="/donate" element={<DonatePage lang="en" />} />

        {/* Indonesian Pages (7) */}
        <Route path="/in/rumah" element={<HomePage lang="id" />} />
        <Route path="/in/tentang-kami" element={<AboutPage lang="id" />} />
        <Route path="/in/actions/program-payung-besar" element={<BigUmbrellaPage lang="id" />} />
        <Route path="/in/actions/aksi-penyelamatan" element={<OperationRescuePage lang="id" />} />
        <Route path="/in/actions/rumah-evergreen" element={<EvergreenHomePage lang="id" />} />
        <Route path="/in/actions/dukungan-kepada-ibu" element={<SupportMotherPage lang="id" />} />
        <Route path="/in/mendonasikan" element={<DonatePage lang="id" />} />

        {/* Russian Sponsorship Page (1) */}
        <Route path="/ru/sponsorship" element={<RuSponsorshipPage />} />

        {CHECKOUT_PAGES.map(({ path }) => (
          <Route key={path} path={path} element={<CheckoutPage path={path} />} />
        ))}

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
