import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Dashboard from "./components/dashboard/Dashboard";
import { Route, Routes, Navigate } from "react-router-dom";

import "./App.css";
import ProductList from "./components/productList/ProductList";
import ProductDetail from "./components/productDetail/ProductDetail";
import SearchResult from "./components/search/SearchResult";
import CartPage from "./components/cart/CartPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchAllProducts } from "./store/productsSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <>
      <section id="header">
        <Header />
      </section>

      <section id="content">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/productlist/:categoryId" element={<ProductList />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/search" element={<SearchResult />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </section>

      <section id="footer">
        <Footer />
      </section>
    </>
  );
}

export default App;
