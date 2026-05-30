import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaStar } from 'react-icons/fa'
import useCart from '../../hooks/useCart'
import { formatPrice } from '../../utils/helpers'
import '../styles/ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1
    })
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <Link to={`/product/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
      </div>

      <div className="product-info">
        <Link to={`/product/${product._id}`} className="product-name">
          {product.name}
        </Link>

        <div className="product-rating">
          <FaStar className="star-icon" />
          <span>{product.rating || 4.5}</span>
        </div>

        <p className="product-description">{product.description?.substring(0, 50)}...</p>

        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn"
            title="Add to cart"
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </div>
  )
}
