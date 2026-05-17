import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CookieBanner } from './components/layout/CookieBanner';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AboutPage } from './pages/AboutPage';
import { BarrJoineryPage } from './pages/BarrJoineryPage';
import { BarrKitchensPage } from './pages/BarrKitchensPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';
import { HomePage } from './pages/HomePage';
import { NewsletterPage } from './pages/NewsletterPage';
import { PqqPage } from './pages/PqqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ROUTES } from './data/footer';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.careers} element={<CareersPage />} />
        <Route path={ROUTES.fractionalKitchens} element={<BarrKitchensPage />} />
        <Route path={ROUTES.fractionalJoinery} element={<BarrJoineryPage />} />
        <Route path={ROUTES.pqq} element={<PqqPage />} />
        <Route path={ROUTES.newsletter} element={<NewsletterPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.cookiePolicy} element={<CookiePolicyPage />} />
        <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicyPage />} />
      </Routes>
      <CookieBanner />
    </BrowserRouter>
  );
}

export default App;
