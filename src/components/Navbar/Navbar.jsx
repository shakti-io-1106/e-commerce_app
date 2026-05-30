import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaUser, FaSignOutAlt, FaSignInAlt } from 'react-icons/fa'
import useAuth from '../../hooks/useAuth'
import useCart from '../../hooks/useCart'
import '../styles/Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()

  const handleLogout = () => {
    logout()
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛒 MERN Shop
        </Link>

        <div className="navbar-center">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
          />
        </div>

        <div className="navbar-menu">
          <Link to="/products" className="nav-link">
            Products
          </Link>

          <Link to="/cart" className="nav-link cart-link">
            <FaShoppingCart />
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {user ? (
            <>
              <Link to="/profile" className="nav-link">
                <FaUser /> {user.fullName}
              </Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="nav-link">
                <FaSignInAlt /> Login
              </Link>
              <Link to="/auth/register" className="nav-link register-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
