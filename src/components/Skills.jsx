import React, { useRef, useEffect, useState } from 'react'
import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    icon: '◈',
    skills: [
      { name: 'React', level: 70 },
      { name: 'JavaScript', level: 80 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 75 },
    ],
  },
  {
    category: 'Design & Creative',
    icon: '◇',
    skills: [
      { name: 'UI/UX Design', level: 78 },
      { name: 'Figma', level: 72 },
      { name: 'Video Editing', level: 80 },
      { name: 'Adobe Premiere Pro', level: 70 },
    ],
  },
  {
    category: 'Backend & Tools',
    icon: '◆',
    skills: [
      { name: 'Node.js', level: 50 },
      { name: 'MongoDB', level: 65 },
      { name: 'Git & GitHub', level: 80 },
      { name: 'REST APIs', level: 60 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className={`skills fade-in ${visible ? 'visible' : ''}`} ref={ref}>
      <div className="section-inner">
        <span className="section-label">Skills</span>
        <h2 className="section-title">What I work with</h2>
        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <div className="skill-group" key={group.category} style={{ transitionDelay: `${gi * 0.12}s` }}>
              <div className="skill-group-header">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill, si) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: visible ? `${skill.level}%` : '0%',
                          transitionDelay: `${gi * 0.12 + si * 0.08}s`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}