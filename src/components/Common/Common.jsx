import React from 'react'
import '../styles/Common.css'

export const Loader = ({ size = 'medium' }) => (
  <div className={`loader ${size}`}></div>
)

export const ErrorMessage = ({ message, onClose }) => (
  <div className="error-message">
    <span>{message}</span>
    {onClose && <button onClick={onClose}>&times;</button>}
  </div>
)

export const SuccessMessage = ({ message, onClose }) => (
  <div className="success-message">
    <span>{message}</span>
    {onClose && <button onClick={onClose}>&times;</button>}
  </div>
)

export const EmptyState = ({ icon, title, message, action }) => (
  <div className="empty-state">
    <div className="empty-state-icon">{icon}</div>
    <h2>{title}</h2>
    <p>{message}</p>
    {action && <div className="empty-state-action">{action}</div>}
  </div>
)

export const Button = ({ children, variant = 'primary', ...props }) => (
  <button className={`btn btn-${variant}`} {...props}>
    {children}
  </button>
)
