import React from "react";
import {Routes, Route} from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";

export default function App() {
  return(
    <div className="app d-flex flex-column min-vh-100">
      <Nav/>
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/portfolio" element={<Portfolio/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/mentions-legales" element={<Legal/>}/>
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}