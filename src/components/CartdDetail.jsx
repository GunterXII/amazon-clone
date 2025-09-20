// src/components/CardDetail.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/product";

export default function CardDetail({ onAddToCart = () => {} }) {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <main className="card-detail container">
        <p>Prodotto non trovato.</p>
        <Link to="/">Torna alla home</Link>
      </main>
    );
  }

  const handleAdd = () => {
    onAddToCart({ id: product.id, title: product.title, price: product.discountedPrice, qty });
    alert(`${qty} x ${product.title} aggiunto al carrello (simulazione)`);
  };

  return (
    <main className="card-detail container" aria-labelledby={`product-title-${product.id}`}>
      <nav className="breadcrumb" aria-label="breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true">/</span>
        <Link to="/category">Categorie</Link> <span aria-hidden="true">/</span>
        <span aria-current="page">{product.title}</span>
      </nav>

      <section className="detail-grid">
        <div className="gallery" aria-label={`${product.title} immagini`}>
          <div className="gallery-main">
            <img src={product.images[0]} alt={`${product.title} - immagine principale`} />
          </div>
          <div className="gallery-thumbs" role="list">
            {product.images.map((src, i) => (
              <button
                key={i}
                className="thumb"
                onClick={(e) => {
                  const main = e.currentTarget.closest(".gallery").querySelector(".gallery-main img");
                  if (main) main.src = src;
                }}
                aria-label={`Mostra immagine ${i + 1}`}
              >
                <img src={src} alt={`${product.title} ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <aside className="product-info">
          <h1 id={`product-title-${product.id}`} className="pd-title">{product.title}</h1>

          <p className="pd-shortdesc">{product.shortDesc}</p>

          <div className="pd-pricing" aria-live="polite">
            <div className="price-row">
              <span className="discounted">€ {product.discountedPrice}</span>
              {product.originalPrice && <span className="original">€ {product.originalPrice}</span>}
              {product.offer && <span className="offer-badge">{product.offer}</span>}
            </div>
            <div className="meta">
              <span className="sku">SKU: {product.sku}</span>
              <span className="availability in-stock">Disponibile</span>
            </div>
          </div>

          <ul className="pd-features">
            {product.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>

          <div className="pd-actions">
            <label htmlFor={`qty-${product.id}`} className="sr-only">Quantità</label>
            <select id={`qty-${product.id}`} value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>

            <button className="btn btn-primary" onClick={handleAdd}>Aggiungi al carrello</button>

            <Link to={product.link} className="btn btn-ghost">Acquista ora</Link>
          </div>

          <div className="pd-extra">
            <Link to={`/wishlist/add/${product.id}`} className="small-link">Aggiungi alla lista</Link>
            <button className="small-link" onClick={() => navigator.share?.({ title: product.title, url: window.location.href })}>Condividi</button>
          </div>
        </aside>
      </section>

      <section className="pd-longdesc">
        <h2>Descrizione</h2>
        <p>{product.longDesc || "Nessuna descrizione estesa disponibile."}</p>

        {product.specs && (
          <>
            <h3>Specifiche</h3>
            <table className="specs">
              <tbody>
                {Object.entries(product.specs).map(([k,v]) => (
                  <tr key={k}><th>{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </section>
    </main>
  );
}
