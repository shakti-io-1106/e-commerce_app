import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { FaShoppingCart, FaStar } from 'react-icons/fa'
import useProducts from '../../hooks/useProducts'
import useCart from '../../hooks/useCart'
import { Loader, EmptyState } from '../../components/Common/Common'
import { formatPrice } from '../../utils/helpers'
import '../../components/styles/ProductDetail.css'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { selectedProduct, isLoading, error, loadProductById } = useProducts()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = React.useState(1)

  useEffect(() => {
    if (id) {
      loadProductById(id)
    }
  }, [id])

  const handleAddToCart = () => {
    addToCart({
      ...selectedProduct,
      quantity: parseInt(quantity)
    })
  }

  if (isLoading) return <Loader />
  if (error) return <EmptyState icon="❌" title="Error" message={error} />
  if (!selectedProduct) return <EmptyState icon="🔍" title="Not Found" message="Product not found" />

  return (
    <div className="container product-detail-page">
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={selectedProduct.image} alt={selectedProduct.name} />
        </div>

        <div className="product-detail-info">
          <h1>{selectedProduct.name}</h1>

          <div className="product-detail-rating">
            <FaStar className="star-icon" />
            <span>{selectedProduct.rating || 4.5} (120 reviews)</span>
          </div>

          <p className="product-detail-category">
            Category: <strong>{selectedProduct.category || 'Uncategorized'}</strong>
          </p>

          <div className="product-detail-price">
            <h2>{formatPrice(selectedProduct.price)}</h2>
            <p className="stock-status">
              {selectedProduct.stock > 0 ? (
                <span className="in-stock">✓ In Stock</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </p>
          </div>

          <p className="product-detail-description">{selectedProduct.description}</p>

          <div className="product-detail-specifications">
            <h3>Specifications</h3>
            <ul>
              <li><strong>Brand:</strong> {selectedProduct.brand || 'N/A'}</li>
              <li><strong>Weight:</strong> {selectedProduct.weight || 'N/A'}</li>
              <li><strong>Dimensions:</strong> {selectedProduct.dimensions || 'N/A'}</li>
            </ul>
          </div>

          <div className="product-detail-actions">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <input
                id="quantity"
                type="number"
                min="1"
                max={selectedProduct.stock || 10}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <button
              onClick={handleAddToCart}
              className="add-to-cart-btn-large"
              disabled={selectedProduct.stock <= 0}
            >
              <FaShoppingCart /> Add to Cart
            </button>
          </div>

          <div className="product-detail-shipping">
            <h3>Shipping & Returns</h3>
            <p>Free shipping on orders over $50</p>
            <p>30-day money-back guarantee</p>
          </div>
        </div>
      </div>
    </div>
  )
}
