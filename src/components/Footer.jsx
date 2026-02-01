import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          Designed & Built by <span>Lohith Varma</span> · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}