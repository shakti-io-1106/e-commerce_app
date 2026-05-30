import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'

import HomePage from './pages/Home/Home'
import ProductListPage from './pages/ProductList/ProductList'
import ProductDetailPage from './pages/ProductDetail/ProductDetail'
import CartPage from './pages/Cart/Cart'
import CheckoutPage from './pages/Checkout/Checkout'
import LoginPage from './pages/Auth/Login'
import RegisterPage from './pages/Auth/Register'
import OrdersPage from './pages/Orders/Orders'
import ProfilePage from './pages/Profile/Profile'

import useAuth from './hooks/useAuth'
import './styles/global.css'

export default function App() {
    const { getCurrentUser } = useAuth()

    useEffect(() => {
        getCurrentUser()
    }, [])

    return (
        <div className="app">
            <Navbar />
            <main className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductListPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/auth/login" element={<LoginPage />} />
                    <Route path="/auth/register" element={<RegisterPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                </Routes>
            </main>
            <Footer />
            <ToastContainer position="bottom-right" autoClose={3000} />
        </div>
    )
}
