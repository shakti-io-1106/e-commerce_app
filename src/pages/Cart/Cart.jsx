import React from 'react'
import { Link } from 'react-router-dom'
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa'
import useCart from '../../hooks/useCart'
import { EmptyState } from '../../components/Common/Common'
import { formatPrice, calculateTotal } from '../../utils/helpers'
import '../../components/styles/Cart.css'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart()
  const total = calculateTotal(items)

  if (items.length === 0) {
    return (
      <div className="container">
        <EmptyState
          icon="🛒"
          title="Your Cart is Empty"
          message="Add some products to your cart to proceed"
          action={<Link to="/products" className="btn btn-primary">Continue Shopping</Link>}
        />
      </div>
    )
  }

  return (
    <div className="container cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <Link to={`/product/${item._id}`}>{item.name}</Link>
                <p>{formatPrice(item.price)}</p>
              </div>

              <div className="cart-item-quantity">
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                  <FaMinus />
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
                  min="1"
                />
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                  <FaPlus />
                </button>
              </div>

              <div className="cart-item-total">
                {formatPrice(item.price * item.quantity)}
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item._id)}
                title="Remove from cart"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal:</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping:</span>
            <span className="free">FREE</span>
          </div>

          <div className="summary-row">
            <span>Tax:</span>
            <span>{formatPrice(total * 0.1)}</span>
          </div>

          <div className="summary-total">
            <span>Total:</span>
            <span>{formatPrice(total * 1.1)}</span>
          </div>

          <Link to="/checkout" className="btn btn-primary btn-block">
            Proceed to Checkout
          </Link>

          <Link to="/products" className="btn btn-secondary btn-block">
            Continue Shopping
          </Link>

          <button onClick={clearCart} className="btn btn-danger btn-block">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  )
}
