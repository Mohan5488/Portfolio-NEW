import React from 'react'
import { FiExternalLink } from 'react-icons/fi'
import './Certifications.css'

const certifications = [
  {
    name: "Claude Certified Developer – Foundations",
    issuer: "Anthropic",
    date: "Oct 2026",
    image: "/assets/claude-certified-developer.png",
    link: "https://www.credly.com/badges/86d11c30-5ec5-47fc-b210-da7d7b14ce1c/public_url",
    linkLabel: "Verify on Credly",
    featured: true,
  },
  {
    name: "Python (Basic)",
    issuer: "HackerRank",
    image: "https://cdn.simpleicons.org/hackerrank",
    link: "https://www.hackerrank.com/certificates/3f2f8a76a881",
    linkLabel: "View certificate",
  },
  {
    name: "SQL (Intermediate)",
    issuer: "HackerRank",
    image: "https://cdn.simpleicons.org/hackerrank",
    link: "https://www.hackerrank.com/certificates/c6b49b9d3bd9",
    linkLabel: "View certificate",
  },
]

const Certifications = () => {
  return (
    <div className='certifications-container'>
      <h1 className='h1'>Credentials</h1>
      <p className='p'>Proof of the craft</p>

      <div className='certifications'>
        {certifications.map((cert) => (
          <div key={cert.link} className={`cert-card ${cert.featured ? 'featured' : ''}`}>
            <img className='cert-badge' src={cert.image} alt={cert.issuer} />
            <div className='cert-info'>
              <h2 className='cert-name'>{cert.name}</h2>
              <span className='cert-meta'>
                {cert.issuer}{cert.date ? ` · ${cert.date}` : ''}
              </span>
            </div>
            <a className='cert-link' href={cert.link} target='_blank' rel='noopener noreferrer'>
              {cert.linkLabel} <FiExternalLink />
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Certifications
