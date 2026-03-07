import React, { useRef, useEffect, useState } from 'react'
import './About.css'

export default function About() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.18 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={`about fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="section-inner">
        <span className="section-label">About</span>
        <h2 className="section-title">A little about me</h2>
        <div className="about-grid">
          <div className="about-text">
              <p>
              I'm a 3rd year Computer Science student with a passion for building things that live on the internet.
              Whether it's architecting a clean frontend, designing intuitive user flows, or editing video content —
              I enjoy the full creative process from concept to polish.
            </p>
            <p>
              I believe great software starts with great design. I focus on creating experiences that are not only
              functional but genuinely enjoyable to use. When I'm not coding, you'll likely find me experimenting
              with video editing or exploring new design systems.
            </p>
          </div>
          <div className="about-card">
            <div className="about-card-row">
              <span className="card-label">Degree</span>
              <span className="card-value">B.Tech in Computer Science</span>
            </div>
            <div className="about-card-row">
              <span className="card-label">Year</span>
              <span className="card-value">3rd Year</span>
            </div>
            <div className="about-card-row">
              <span className="card-label">Focus</span>
              <span className="card-value">Web Dev · UI/UX · Video Editing</span>
            </div>
            <div className="about-card-row">
              <span className="card-label">Available</span>
              <span className="card-value available-badge">For Internships</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}