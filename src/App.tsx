import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import ShopCategory from "./pages/ShopCategory";
import About from "./pages/About";
import Journal from "./pages/Journal";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop/:slug" element={<ShopCategory />} />
        <Route path="about" element={<About />} />
        <Route path="journal" element={<Journal />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}