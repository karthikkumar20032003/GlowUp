import React from "react";
import "./Glowup.css";
import {Container} from "react-bootstrap"

export default function Glowup() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-overlay">
          <h1>Radiance, Rooted in Nature</h1>
          <p>
            Clean formulas for a conscious glow.
            <br />
            Dermatologist tested, planet-approved
          </p>
          <button className="cta-btn">Shop the Collection</button>
        </div>
      </section>

      <section className="products">
        <h2>Products</h2>

        <Container className="container" >
            <div className="display">
          <div className="product-card">
            <img
              src="/cream.png"
              alt="Face Cream"
            />
            <p>Face Cream</p>
          </div>

          <div className="product-card">
            <img
              src="lotion.png"
              alt="Body Lotion"
            />
            <p>Body Lotion</p>
          </div>

          <div className="product-card">
            <img
              src="/cream1.png"
              alt="Moisturizer"
            />
            <p>Moisturizer</p>
          </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
