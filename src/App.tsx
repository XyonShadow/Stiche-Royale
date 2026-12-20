import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import ShopCategory from "./pages/ShopCategory";
import ProductDetail from "./pages/ProductDetail";
import Collections from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Wishlist from "./pages/Wishlist";
import Search from "./pages/Search";
import Account from "./pages/Account";
import Bespoke from "./pages/Bespoke";
import About from "./pages/About";
import Journal from "./pages/Journal";
import JournalPost from "./pages/JournalPost";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import SizeGuide from "./pages/SizeGuide";
import InfoPage from "./pages/InfoPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        {/* Shop */}
        <Route path="shop/:slug" element={<ShopCategory />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="collections" element={<Collections />} />
        <Route path="collections/:slug" element={<CollectionDetail />} />
        <Route path="search" element={<Search />} />
        <Route path="bespoke" element={<Bespoke />} />

        {/* Buying */}
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="account" element={<Account />} />

        {/* The house */}
        <Route path="about" element={<About />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<JournalPost />} />
        <Route path="craftsmanship" element={<InfoPage page="craftsmanship" />} />
        <Route path="careers" element={<InfoPage page="careers" />} />
        <Route path="press" element={<InfoPage page="press" />} />

        {/* Client care */}
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="size-guide" element={<SizeGuide />} />
        <Route path="shipping-returns" element={<InfoPage page="shipping-returns" />} />
        <Route path="care-instructions" element={<InfoPage page="care-instructions" />} />

        {/* Legal */}
        <Route path="privacy" element={<InfoPage page="privacy" />} />
        <Route path="terms" element={<InfoPage page="terms" />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
