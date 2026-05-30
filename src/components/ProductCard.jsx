import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../App'

export default function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext)

    return (
        <div className="card">
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
            </Link>
            <div className="card-footer">
                <strong>${product.price.toFixed(2)}</strong>
                <button onClick={() => addToCart(product)}>Add</button>
            </div>
        </div>
    )
}
