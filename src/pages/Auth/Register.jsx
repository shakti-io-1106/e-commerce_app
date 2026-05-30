import React, { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { toast } from 'react-toastify'
import useAuth from '../../hooks/useAuth'
import { registerSchema } from '../../utils/validators'
import '../../components/styles/Auth.css'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { user, isLoading, register } = useAuth()

  useEffect(() => {
    if (user) navigate('/')
  }, [user])

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const { confirmPassword, ...data } = values
      await register(data)
      toast.success('Account created successfully!')
      navigate('/')
    } catch (error) {
      toast.error(error.message || 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Register</h1>

        <Formik
          initialValues={{
            fullName: '',
            email: '',
            password: '',
            confirmPassword: ''
          }}
          validationSchema={registerSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="auth-form">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <Field
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                />
                <ErrorMessage name="fullName" component="div" className="error" />
              </div>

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

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <Field
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••"
                />
                <ErrorMessage name="confirmPassword" component="div" className="error" />
              </div>

              <button type="submit" disabled={isSubmitting || isLoading} className="btn-submit">
                {isLoading ? 'Creating account...' : 'Register'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-footer">
          Already have an account? <Link to="/auth/login">Login here</Link>
        </p>
      </div>
    </div>
  )
}
