import React, { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { toast } from 'react-toastify'
import useAuth from '../../hooks/useAuth'
import { loginSchema } from '../../utils/validators'
import '../../components/styles/Auth.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const { user, isLoading, login } = useAuth()

  useEffect(() => {
    if (user) navigate('/')
  }, [user])

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await login(values)
      toast.success('Logged in successfully!')
      navigate('/')
    } catch (error) {
      toast.error(error.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Login</h1>

        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                />
                <ErrorMessage name="email" component="div" className="error" />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••"
                />
                <ErrorMessage name="password" component="div" className="error" />
              </div>

              <button type="submit" disabled={isSubmitting || isLoading} className="btn-submit">
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-footer">
          Don't have an account? <Link to="/auth/register">Register here</Link>
        </p>
      </div>
    </div>
  )
}
