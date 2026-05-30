import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { toast } from 'react-toastify'
import useAuth from '../../hooks/useAuth'
import { profileSchema } from '../../utils/validators'
import '../../components/styles/Profile.css'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  useEffect(() => {
    if (!user) {
      navigate('/auth/login')
    }
  }, [user])

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // TODO: Implement profile update API call
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    toast.success('Logged out successfully!')
  }

  if (!user) return null

  return (
    <div className="container profile-page">
      <h1>My Profile</h1>

      <div className="profile-content">
        <Formik
          initialValues={{
            fullName: user.fullName || '',
            email: user.email || '',
            phone: user.phone || '',
            address: user.address || ''
          }}
          validationSchema={profileSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="profile-form">
              <div className="form-section">
                <h2>Personal Information</h2>

                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <Field id="fullName" name="fullName" type="text" />
                  <ErrorMessage name="fullName" component="div" className="error" />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <Field id="email" name="email" type="email" disabled />
                  <ErrorMessage name="email" component="div" className="error" />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <Field id="phone" name="phone" type="tel" />
                  <ErrorMessage name="phone" component="div" className="error" />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <Field id="address" name="address" type="text" />
                  <ErrorMessage name="address" component="div" className="error" />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-submit">
                  Update Profile
                </button>
              </div>
            </Form>
          )}
        </Formik>

        <div className="profile-actions">
          <h2>Account Actions</h2>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
