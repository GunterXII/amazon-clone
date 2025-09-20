// src/components/Box.jsx
import React from "react";
import { Link } from "react-router-dom";

import box1 from "../assets/box1-1.jpg";
import box2 from "../assets/box1-2.jpg";
import box3 from "../assets/box1-3.jpg";
import box4 from "../assets/box1-4.jpg";
import box5 from "../assets/box2-1.jpg";
import box6 from "../assets/box2-2.jpg";
import box7 from "../assets/box2-3.jpg";
import box8 from "../assets/box2-4.jpg";
import box9 from "../assets/box3-1.jpg";
import box10 from "../assets/box3-2.jpg";
import box11 from "../assets/box3-3.jpg";
import box12 from "../assets/box3-4.jpg";

import products from "../data/product.js";

const boxes = [
  { id: "c1", title: "Resi internazionali gratuiti", img: box1, link: "/category/returns" },
  { id: "c2", title: "Anno Lunare", img: box2, link: "/category/lunar-new-year" },
  { id: "c3", title: "Giocattoli sotto $25", img: box3, link: "/category/toys" },
  { id: "c4", title: "Offerte PC", img: box4, link: "/category/pcs" },
  { id: "c5", title: "Prodotti per la cura", img: box5, link: "/category/grooming" },
  { id: "c6", title: "Ultimi dispositivi", img: box6, link: "/category/devices" },
  { id: "c7", title: "Cibo per animali", img: box7, link: "/category/pets" },
  { id: "c8", title: "Moda", img: box8, link: "/category/fashion" },
  { id: "c9", title: "Cartoleria", img: box9, link: "/category/stationery" },
  { id: "c10", title: "Portatili per studio", img: box10, link: "/category/laptops" },
  { id: "c11", title: "Poltrone da ufficio", img: box11, link: "/category/chairs" },
  { id: "c12", title: "Monitor da gaming", img: box12, link: "/category/monitors" },
];

const Box = () => {
  return (
    <>
      {/* prima riga di box (4) */}
      <div className="box-row header-box">
        {boxes.slice(0,4).map(b => (
          <div key={b.id} className="box-col">
            {/* immagine + titolo + CTA tutti linkati */}
            <Link to={b.link} aria-label={`Vai a ${b.title}`}>
              <h3>{b.title}</h3>
              <img src={b.img} alt={b.title} />
            </Link>
            <Link to={b.link} className="box-cta">Acquista</Link>
          </div>
        ))}
      </div>

      {/* seconda riga */}
      <div className="box-row">
        {boxes.slice(4,8).map(b => (
          <div key={b.id} className="box-col">
            <Link to={b.link} aria-label={`Vai a ${b.title}`}>
              <h3>{b.title}</h3>
              <img src={b.img} alt={b.title} />
            </Link>
            <Link to={b.link} className="box-cta">Acquista</Link>
          </div>
        ))}
      </div>

      {/* slider immagini: i primi 10 prodotti; clic -> dettaglio */}
      <div className="products-slider">
        <h2>Più venduti in Sport & Outdoor</h2>
        <div className="products">
          {products.slice(0,10).map(p => (
            <Link key={p.id} to={p.link} className="product-thumb" aria-label={`Vai a ${p.title}`}>
              <img src={p.images[0]} alt={p.title} />
            </Link>
          ))}
        </div>
      </div>

      {/* terza riga di box */}
      <div className="box-row">
        {boxes.slice(8,12).map(b => (
          <div key={b.id} className="box-col">
            <Link to={b.link} aria-label={`Vai a ${b.title}`}>
              <h3>{b.title}</h3>
              <img src={b.img} alt={b.title} />
            </Link>
            <Link to={b.link} className="box-cta">Acquista</Link>
          </div>
        ))}
      </div>

      {/* products with price: products 11-20 */}
      <div className="products-slider-with-price">
        <h2>Offerte sotto $25</h2>
        <div className="products">
          {products.slice(10).map((p) => (
            <div className="product-card" key={p.id}>
              <Link to={p.link} className="product-img-link" aria-label={`Vai a ${p.title}`}>
                <img src={p.images[0]} alt={p.title} className="product-img" />
              </Link>

              <div className="product-body">
                <Link to={p.link} className="product-title-link">
                  <h4 className="product-title">{p.title}</h4>
                </Link>

                <p className="product-price">
                  <span className="discounted-price">€ {p.discountedPrice}</span>
                  <span className="original-price">€ {p.originalPrice}</span>
                </p>

                <div className="product-offer">
                  <span className="offer-badge">{p.offer}</span>
                </div>

                <div className="product-cta-row">
                  <Link to={p.link} className="btn-buy">Scopri</Link>
                  <button className="btn-buy-ghost" onClick={() => console.log("Aggiungi al carrello:", p.id)}>Aggiungi al carrello</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Box;
