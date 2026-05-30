import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products'
import { CartContext } from '../App'

export default function ProductDetail() {
    const { id } = useParams()
    const product = products.find((p) => String(p.id) === id)
    const { addToCart } = useContext(CartContext)

    if (!product) return <div className="container">Product not found</div>

    return (
        <div className="container detail">
            <img src={product.image} alt={product.name} />
            <div>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <p><strong>${product.price.toFixed(2)}</strong></p>
                <button onClick={() => addToCart(product)}>Add to cart</button>
            </div>
        </div>
    )
}
