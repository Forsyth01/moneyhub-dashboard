import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import Shop from "./pages/Shop.jsx";
import Settings from "./pages/Settings.jsx";
import Security from "./pages/Security.jsx";
import Statistics from "./pages/Statistics.jsx";
import Customers from "./pages/Customers.jsx";
import Messages from "./pages/Messages.jsx";
import Transactions from "./pages/Transactions.jsx";
import ProductsList from "./pages/product/ProductsList.jsx";
import ProductsAdd from "./pages/product/ProductsAdd.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <ThemeProvider>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="shop" element={<Shop />} />
        <Route path="customers" element={<Customers />} />
        <Route path="statistics" element={<Statistics />} />
        <Route path="messages" element={<Messages />} />
        <Route path="products/list" element={<ProductsList/>} />
        <Route path="products/add" element={<ProductsAdd/>} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="security" element={<Security />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </>
);
