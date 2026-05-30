import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaArrowRight } from 'react-icons/fa'
import '../../components/styles/Home.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MERN Shop</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="cta-button">
            <FaArrowRight /> Start Shopping
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">📦</div>
          <h3>Fast Shipping</h3>
          <p>Free shipping on orders over $50</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🔒</div>
          <h3>Secure Payment</h3>
          <p>Your payment information is safe with us</p>
        </div>
        <div className="feature">
          <div className="feature-icon">↩️</div>
          <h3>Easy Returns</h3>
          <p>30-day money-back guarantee</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💬</div>
          <h3>24/7 Support</h3>
          <p>Customer support available round the clock</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Shop?</h2>
        <p>Browse thousands of products and find what you love</p>
        <Link to="/products" className="primary-button">
          <FaShoppingCart /> Browse All Products
        </Link>
      </section>
    </div>
  )
}
