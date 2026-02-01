import React, { useRef, useEffect, useState } from 'react'
import './Projects.css'

const projects = [
  {
    id: 1,
    number: '01',
    title: 'Hackathon Registration Portal',
    desc: 'A full-stack registration website built for a national-level hackathon. For participants to register, view event details, and connect with organizers.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/Lohith-Varma/Hack-with-Vizag-3.0',
    live: 'https://www.hackwithvizag.com/',
  },
  {
    id: 2,
    number: '02',
    title: 'Netflix Clone',
    desc: 'A responsive streaming platform UI clone with a curated carousel layout — closely mirroring the real Netflix experience.',
    tags: ['HTML', 'CSS'],
    github: 'https://github.com/Lohith-Varma/Netflix-Clone',
    live: '#',
  },
  {
    id: 3,
    number: '03',
    title: 'Aca-Vision',
    desc: 'A collaborative platform connecting students with peers and mentors. Includes profile matching, real-time messaging, session booking, and a community feed for knowledge sharing.',
    tags: ['React', 'Node.js', 'MongoDB', 'Clerk'],
    github: 'https://github.com/siddu0426/AcaVision',
    live: 'https://aca-vision.vercel.app',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.12 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className={`projects fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="section-inner">
        <span className="section-label">Projects</span>
        <h2 className="section-title">Things I've built</h2>
        <div className="projects-list">
          {projects.map((project, i) => (
            <div className="project-card" key={project.id} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <div className="project-links">
                  <a href={project.github} className="project-link" aria-label="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </a>
                  <a href={project.live} className="project-link" aria-label="Live">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}