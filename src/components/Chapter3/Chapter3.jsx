import React from 'react'
import '../Chapter3/Chapter3.css'

const tools = [
  { name: "Python", image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" },
  { name: "LangGraph", image: "/assets/langgraph-color.svg" },
  { name: "LangChain", image: "https://avatars.githubusercontent.com/u/126733545?s=200&v=4" },
  { name: "MCP", image: "https://cdn.simpleicons.org/modelcontextprotocol/ffffff" },
  { name: "OpenAI", image: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg", invert: true },
  { name: "Gemini", image: "https://cdn.simpleicons.org/googlegemini" },
  { name: "FastAPI", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "Django REST Framework", image: "/assets/drf.png" },
  { name: "SQL", image: "https://cdn-icons-png.flaticon.com/512/2772/2772128.png" },
  { name: "PostgreSQL", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "FAISS", image: "https://cdn.simpleicons.org/meta" },
  { name: "Redis", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  { name: "Docker", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "OpenCV", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
  { name: "Git & GitHub", image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Git-logo.svg" },
]

const concepts = [
  "RAG",
  "ReAct",
  "Multi-Agent Systems",
  "Tool Calling",
  "Human-in-the-Loop",
  "Prompt Engineering",
]


const Chapter3 = () => {
  return (
    <div className='chapter-container'>
        <h1 className='h1'>Chapter 3</h1>
        <p className='p'>The Tools I Collected</p>

        <div className="tools">
            {tools.map((tool) => (
                <div className="tool" key={tool.name}>
                    <img src={tool.image} alt={tool.name} style={tool.invert ? { filter: 'invert(1)' } : undefined} />
                    <h2>{tool.name}</h2>
                </div>
            ))}
        </div>

        <p className='concepts-label'>What I build with them</p>
        <div className="concepts">
            {concepts.map((c) => (
                <span className="concept-tag" key={c}>{c}</span>
            ))}
        </div>

        <p style={{marginTop : "60px"}} className='p'><span className='quote'>"</span>I don't collect tools. I use what solves the problem best<span className='quote'>"</span></p>
    </div>
  )
}

export default Chapter3