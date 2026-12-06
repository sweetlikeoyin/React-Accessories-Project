import { Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ProductDetails } from "./pages/ProductDetails";
import { SellerLayout } from "./pages/OrderPage";
import { AddProduct } from "./pages/AddProduct";
import { ProductList } from "./pages/ProductList";
import { SellerOrders } from "./pages/SellerOrders";
import { SignIn } from "./pages/SignIn";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="productdetails/:id" element={<ProductDetails />} />
      <Route path="signin" element={<SignIn />} />

      <Route path="sellers" element={<SellerLayout />}>
        <Route index element={<AddProduct />} />
        <Route path="product-list" element={<ProductList />} />
        <Route path="orders" element={<SellerOrders />} />
      </Route>
    </Routes>
  );
}

export default App;
