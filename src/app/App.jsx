import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from '../context/StoreContext';
import { Header } from '../components/navigation/Header';
import { SearchOverlay } from '../components/navigation/SearchOverlay';
import { CartDrawer } from '../components/commerce/CartDrawer';
import { WishlistDrawer } from '../components/commerce/WishlistDrawer';
import { QuickViewModal } from '../components/products/QuickViewModal';
import { Toast } from '../components/common/Toast';
import { SplashScreen } from '../components/common/SplashScreen';
import { Footer } from '../components/layout/Footer';

import { HomePage } from '../pages/HomePage';
import { ShopPage } from '../pages/ShopPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { WholesalePage } from '../pages/WholesalePage';
import { CollectionsPage } from '../pages/CollectionsPage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <SplashScreen />
        <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#101426]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/wholesale" element={<WholesalePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />

          {/* Global Interactive Overlays */}
          <SearchOverlay />
          <CartDrawer />
          <WishlistDrawer />
          <QuickViewModal />
          <Toast />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
