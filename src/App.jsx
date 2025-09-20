// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Box from "./components/Box";
import Footer from "./components/Footer";
import CardDetail from "./components/CartdDetail";

import products from "./data/product"; // assicurati di avere src/data/products.js

import header from "./assets/header1.jpg";
import header2 from "./assets/header2.jpg";
import header3 from "./assets/header3.jpg";
import header4 from "./assets/header4.jpg";
import header5 from "./assets/header5.jpg";
import header6 from "./assets/header6.jpg";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const imgs = [header, header2, header3, header4, header5, header6];

function Home() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // mappa immagini a prodotti featured (se non bastano prodotti, ricicla gli ultimi)
  const featured = products.slice(0, imgs.length).map(p => p) ;
  // se products < imgs.length, riempi riciclando
  while (featured.length < imgs.length) {
    featured.push(products[0]);
  }

  function changeSlideNext() {
    setFade(false);
    setTimeout(() => {
      setIndex(prev => (prev + 1) % imgs.length);
      setFade(true);
    }, 300);
  }

  function changeSlidePrev() {
    setFade(false);
    setTimeout(() => {
      setIndex(prev => (prev - 1 + imgs.length) % imgs.length);
      setFade(true);
    }, 300);
  }

  useEffect(() => {
    const interval = setInterval(changeSlideNext, 5000);
    return () => clearInterval(interval);
  }, []); // esegui solo all mount

  return (
    <>
      <Navbar />
      <div className="header-slider" style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
        

        {/* IMAGE WRAPPED IN LINK -> porta a detail */}
        <Link
          to={featured[index]?.link || "/"}
          aria-label={featured[index] ? `Vai a ${featured[index].title}` : "Apri dettaglio"}
          style={{ display: "block" }}
        >
          <img
            src={imgs[index]}
            alt={featured[index] ? featured[index].title : `Slide ${index + 1}`}
            className={fade ? "header-img" : "fade-out header-img"}
            loading="lazy"
            style={{
              width: "100%",
              display: "block",
              objectFit: "cover",
              transition: "opacity 300ms ease",
            }}
          />
        </Link>

        <button
          className="control_next"
          onClick={changeSlideNext}
          aria-label="Slide successivo"
          style={{
            position: "absolute",
            right: 12,
            top: "40%",
            zIndex: 2,
            background: "rgba(255,255,255,0.85)",
            border: 0,
            padding: 12,
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          <FaArrowRight />
        </button>
      </div>

      <Box />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<CardDetail />} />
        {/* puoi aggiungere route per categorie */}
      </Routes>
    
  );
}
