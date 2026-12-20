import React from 'react'
import '../Experience/Experience.css'

const experiences = [
    {
        company: "Sweya AI",
        location: "Visakhapatnam, India",
        image : "https://sweya.ai/favicon.ico",
        entries: [
          {
            role: "Agentic AI Engineer",
            type: "Full-Time",
            start: "Jul 2026",
            end: "Present",
            projects: [
              {
                name: "Invoice Data Extraction System",
                kind: "Client Project",
                tech: ["LangGraph", "Gemini", "Azure AI Document Intelligence", "Python"],
                bullets: [
                  "Developed and deployed a production-grade Agentic AI invoice extraction system using LangGraph and Gemini, generating vendor-specific Python regex extractors with automated JSON validation and iterative refinement.",
                  "Integrated Azure AI Document Intelligence for OCR processing of scanned invoices, implementing secure deletion of analysis results immediately after text retrieval.",
                  "Delivered the Telecom invoice extraction workflow, which received client sign-off; currently extending the solution to Utility invoices. Enabled client-side generation and evaluation of 20 vendor-specific extractors from approximately 1,000 invoices, achieving reported extraction accuracy above 90%.",
                  "Reduced manual invoice processing time by about 83% (from approximately 30 minutes to 5 minutes, including user review) by implementing reusable vendor-specific extractors and automated regeneration for failed cases using three representative invoices."
                ]
              }
            ]
          }
        ]
      },
    {
        company: "Sweya AI",
        location: "Visakhapatnam, India",
        image : "https://sweya.ai/favicon.ico",
        entries: [
          {
            role: "Agentic AI Intern",
            type: "Internship",
            start: "May 2025",
            end: "Jun 2026",
            projects: [
              {
                name: "Checkout Recommendation Agent",
                kind: "Client PoC",
                tech: ["FastAPI", "PostgreSQL", "pgvector"],
                bullets: [
                  "Secured client approval for full-scale development of an AI-powered checkout recommendation PoC that analyzes cart contents, calculates the price gap to the next reward milestone, and recommends relevant products within dynamic price constraints.",
                  "Built the backend with FastAPI and PostgreSQL, collecting store product data and using pgvector similarity search for product recommendations."
                ]
              },
              {
                name: "Cow Identification System",
                kind: "PoC",
                tech: ["OpenCV", "ORB", "KNN", "Cascade Classifier"],
                bullets: [
                  "Designed a computer vision PoC that identifies cows from nose biometric patterns to support highway accident prevention, using ORB feature matching with KNN and a custom cascade classifier to link each cow to a persistent identity and owner record."
                ]
              }
            ]
          }
        ]
      }
]

const Experience = () => {
  return (
    <div id='experience' className='experience-section'>
         <h2 className='h1'>Experience</h2>
        <p className='p' style={{marginBottom: "20px"}}><span className='quote'>"</span>The only source of knowledge is experience<span className='quote'>"</span></p>

      <div className='experience-wrapper'>
       
        {experiences.map((exp, idx) => (
          <div key={idx} className='experience-card'>
            <div className='experience-header'>
              <div className='experience-company'>
                <img className='experience-logo' src={exp.image} alt={exp.company} />
                <h3 className='experience-company-name'>{exp.company}</h3>
              </div>
              <span className='experience-location'>{exp.location}</span>
            </div>
            <div className='experience-entries'>
              {exp.entries.map((e, i) => (
                <div key={i} className='experience-entry'>
                  <div className='experience-entry-header'>
                    <strong className='experience-role'>{e.role}</strong>
                    <span className='experience-type'>{e.type}</span>
                    <span className='experience-dates'>{e.start} – {e.end}</span>
                  </div>
                  {e.projects && e.projects.map((p, k) => (
                    <div key={k} className='experience-project'>
                      <div className='experience-project-header'>
                        <span className='experience-project-name'>{p.name}</span>
                        <span className='experience-project-kind'>{p.kind}</span>
                      </div>
                      <div className='experience-tech'>
                        {p.tech.map((t, m) => (
                          <span key={m} className='experience-tech-tag'>{t}</span>
                        ))}
                      </div>
                      <ul className='experience-bullets'>
                        {p.bullets.map((b, j) => (
                          <li className='experience-bullet' key={j}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {e.bullets && (
                    <ul className='experience-bullets'>
                      {e.bullets.map((b, j) => (
                        <li className='experience-bullet' key={j}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience