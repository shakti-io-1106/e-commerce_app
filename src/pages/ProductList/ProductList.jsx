import React, { useEffect, useState } from 'react'
import useProducts from '../../hooks/useProducts'
import ProductCard from '../../components/ProductCard/ProductCard'
import { Loader, EmptyState } from '../../components/Common/Common'
import '../../components/styles/ProductList.css'

export default function ProductListPage() {
  const { products, isLoading, error, loadProducts, setFilters } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    const filters = {}
    if (searchQuery) filters.search = searchQuery
    if (category) filters.category = category
    loadProducts(filters)
  }, [searchQuery, category])

  return (
    <div className="container product-list-page">
      <div className="product-filters">
        <h2>Products</h2>

        <div className="filter-group">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="home">Home & Garden</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <EmptyState icon="❌" title="Error" message={error} />
      ) : products.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No Products Found"
          message="Try adjusting your filters or search query"
        />
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
