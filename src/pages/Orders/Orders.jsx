import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import useCart from '../../hooks/useCart'
import orderService from '../../services/api/orderService'
import { Loader, EmptyState } from '../../components/Common/Common'
import { formatPrice } from '../../utils/helpers'
import '../../components/styles/Orders.css'

export default function OrdersPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/auth/login')
      return
    }

    const fetchOrders = async () => {
      try {
        setIsLoading(true)
        const response = await orderService.getOrders()
        setOrders(Array.isArray(response) ? response : response.orders || [])
      } catch (err) {
        setError(err.message || 'Failed to load orders')
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrders()
  }, [user])

  if (isLoading) return <Loader />
  if (error) return <EmptyState icon="❌" title="Error" message={error} />

  return (
    <div className="container orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No Orders Yet"
          message="You haven't placed any orders yet"
          action={<button onClick={() => navigate('/products')} className="btn btn-primary">Start Shopping</button>}
        />
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order._id}</h3>
                  <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="order-status" data-status={order.status}>
                  {order.status?.toUpperCase()}
                </div>
              </div>

              <div className="order-items">
                {order.items?.map((item) => (
                  <div key={item._id} className="order-item">
                    <span>{item.name} x {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  Total: <strong>{formatPrice(order.totalAmount)}</strong>
                </div>
                <button onClick={() => navigate(`/orders/${order._id}`)} className="btn btn-secondary">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
