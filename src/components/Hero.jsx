import React, { useState, useEffect } from 'react'
import './Hero.css'

const roles = ['Web Developer', 'UI/UX Designer', 'Video Editor']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 60)
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1600)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 35)
    } else {
      setIsDeleting(false)
      setRoleIndex((roleIndex + 1) % roles.length)
    }

    setDisplayedText(currentRole.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">Lohith Varma</h1>
        <div className="hero-role-wrapper">
          <span className="hero-role">{displayedText}<span className="cursor">|</span></span>
        </div>
        <p className="hero-desc">
          A 3rd year CS student crafting digital experiences — from clean interfaces to immersive platforms.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-deco" aria-hidden="true">
        <div className="deco-circle deco-1"></div>
        <div className="deco-circle deco-2"></div>
        <div className="deco-circle deco-3"></div>
      </div>
    </section>
  )
}