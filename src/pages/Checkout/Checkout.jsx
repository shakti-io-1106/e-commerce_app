import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { toast } from 'react-toastify'
import useCart from '../../hooks/useCart'
import useAuth from '../../hooks/useAuth'
import orderService from '../../services/api/orderService'
import { checkoutSchema } from '../../utils/validators'
import { calculateTotal, formatPrice } from '../../utils/helpers'
import '../../components/styles/Checkout.css'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, clearCart, totalPrice } = useCart()
  const { user } = useAuth()
  const taxAmount = totalPrice * 0.1
  const finalTotal = totalPrice + taxAmount

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const orderData = {
        items,
        shippingAddress: values,
        totalAmount: finalTotal
      }

      await orderService.createOrder(orderData)
      toast.success('Order placed successfully!')
      clearCart()
      navigate('/orders')
    } catch (error) {
      toast.error(error.message || 'Failed to place order')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <div className="checkout-form">
          <Formik
            initialValues={{
              fullName: user?.fullName || '',
              email: user?.email || '',
              phone: user?.phone || '',
              address: user?.address || '',
              city: '',
              state: '',
              zipCode: '',
              country: ''
            }}
            validationSchema={checkoutSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                <div className="form-section">
                  <h2>Shipping Information</h2>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name</label>
                      <Field id="fullName" name="fullName" type="text" />
                      <ErrorMessage name="fullName" component="div" className="error" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <Field id="email" name="email" type="email" />
                      <ErrorMessage name="email" component="div" className="error" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <Field id="phone" name="phone" type="tel" />
                      <ErrorMessage name="phone" component="div" className="error" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <Field id="address" name="address" type="text" />
                    <ErrorMessage name="address" component="div" className="error" />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="city">City</label>
                      <Field id="city" name="city" type="text" />
                      <ErrorMessage name="city" component="div" className="error" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="state">State</label>
                      <Field id="state" name="state" type="text" />
                      <ErrorMessage name="state" component="div" className="error" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="zipCode">Zip Code</label>
                      <Field id="zipCode" name="zipCode" type="text" />
                      <ErrorMessage name="zipCode" component="div" className="error" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="country">Country</label>
                      <Field id="country" name="country" type="text" />
                      <ErrorMessage name="country" component="div" className="error" />
                    </div>
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-submit btn-large">
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </Form>
            )}
          </Formik>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          <div className="summary-items">
            {items.map((item) => (
              <div key={item._id} className="summary-item">
                <span>{item.name} x {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Subtotal:</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>{formatPrice(taxAmount)}</span>
          </div>

          <div className="summary-total">
            <span>Total:</span>
            <span>{formatPrice(finalTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
