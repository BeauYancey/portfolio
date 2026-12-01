'use client'

import { useEffect, useState } from 'react'
type SectionName = 'about' | 'experience' | 'projects' | 'contact'
const sections: SectionName[] = ['about', 'experience', 'projects', 'contact']

function Dock() {
  const [active, setActive] = useState<SectionName>('about')

  useEffect(() => {
    const handleScroll = () => {
      const threshold = 0.25 * window.innerHeight
      for (const name of sections) {
        const section = document.getElementById(name)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.bottom >= threshold && rect.top <= threshold) {
            setActive(name)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <nav className="dock">
      <h1><a href="#">Beau Yancey</a></h1>
      <p className="headline">Software Engineer</p>
      <img className="headshot" alt="Beau" src="/headshot.png" width={383} height={382} />
      <ul className="nav-list">
        <li>
          <a className={'nav-link' + (active === 'about' ? ' active' : '')} href="#about">
            <span className="nav-indicator" />
            <span className="nav-text">About Me</span>
          </a>
        </li>
        <li>
          <a className={'nav-link' + (active === 'experience' ? ' active' : '')} href="#experience">
            <span className="nav-indicator" />
            <span className="nav-text">Experience</span>
          </a>
        </li>
        <li>
          <a className={'nav-link' + (active === 'projects' ? ' active' : '')} href="#projects">
            <span className="nav-indicator" />
            <span className="nav-text">Projects</span>
          </a>
        </li>
        <li>
          <a className={'nav-link' + (active === 'contact' ? ' active' : '')} href="#contact">
            <span className="nav-indicator" />
            <span className="nav-text">Contact Me</span>
          </a>
        </li>
      </ul>
      <ul className="social-links">
        <li><a href="https://github.com/BeauYancey" target="_blank" rel="noreferrer"><picture><source srcSet="/github-white.png" media="(prefers-color-scheme: dark)" width={123} height={120} /><img className="social" src="/github.png" alt="GitHub" width={120} height={120} /></picture></a></li>
        <li><a href="https://www.instagram.com/beaujyancey/" target="_blank" rel="noreferrer"><img className="social" src="/insta.png" alt="Instagram" width={120} height={120} /></a></li>
        <li><a href="https://www.linkedin.com/in/beau-yancey/" target="_blank" rel="noreferrer"><img className="social" src="/linkedin.png" alt="LinkedIn" width={141} height={120} /></a></li>
      </ul>
    </nav>
  )
}

export default Dock
