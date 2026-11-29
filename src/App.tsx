import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Category from "./pages/Category";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import MobileCTABar from "./components/MobileCTABar";
import CookieConsent from "./components/CookieConsent";
import {
  captureAttribution,
  initAnalytics,
  onConsentChange,
  trackOutboundLink,
  trackPageView,
} from "./lib/analytics";

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    if (initAnalytics()) {
      trackPageView(location.pathname + location.search);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    return onConsentChange((status) => {
      if (status === "granted" && initAnalytics()) {
        trackPageView(window.location.pathname + window.location.search);
      }
    });
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      const href = link?.getAttribute("href");
      if (!href) return;

      trackOutboundLink(href, link.textContent?.trim().slice(0, 100) ?? "");
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
};

const App = () => (
  <div className="flex min-h-screen flex-col pb-16 md:pb-0">
    <ScrollManager />
    <AnalyticsTracker />
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-lift"
    >
      Pular para o conteúdo
    </a>
    <Header />
    <main id="conteudo" className="flex-1">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/produtos/:slug" element={<ProductDetail />} />
        <Route path="/especialidades/:slug" element={<Category />} />
        <Route path="/politica-de-privacidade" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <WhatsAppFloat />
    <MobileCTABar />
    <CookieConsent />
  </div>
);

export default App;
