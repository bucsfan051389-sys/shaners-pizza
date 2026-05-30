import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";

const Menu = lazy(() => import("./pages/Menu.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Location = lazy(() => import("./pages/Location.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const SportsBar = lazy(() => import("./pages/SportsBar.jsx"));
const SandwichShop = lazy(() => import("./pages/SandwichShop.jsx"));
const Takeout = lazy(() => import("./pages/Takeout.jsx"));
const CityPage = lazy(() => import("./pages/CityPage.jsx"));

function Fallback() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="brand-mark" style={{ width: 56, height: 56 }} aria-label="Loading"></div>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Fallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/sports-bar" element={<SportsBar />} />
          <Route path="/sandwich-shop" element={<SandwichShop />} />
          <Route path="/take-out" element={<Takeout />} />
          <Route path="/location" element={<Location />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/:slug" element={<CityPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
