import React, { useContext } from 'react'
import { CartContext } from '../App'

export default function Cart() {
    const { cart, removeFromCart } = useContext(CartContext)

    const total = cart.reduce((s, p) => s + p.price * p.qty, 0)

    if (cart.length === 0) return <div className="container">Your cart is empty</div>

    return (
        <div className="container">
            <h2>Your Cart</h2>
            <ul className="cart-list">
                {cart.map((p) => (
                    <li key={p.id}>
                        <img src={p.image} alt={p.name} />
                        <div className="cart-meta">
                            <strong>{p.name}</strong>
                            <div>Qty: {p.qty}</div>
                            <div>${(p.price * p.qty).toFixed(2)}</div>
                            <button onClick={() => removeFromCart(p.id)}>Remove</button>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="cart-total">
                <strong>Total: ${total.toFixed(2)}</strong>
                <button onClick={() => alert('Mock checkout — implement backend to process orders')}>Checkout</button>
            </div>
        </div>
    )
}
