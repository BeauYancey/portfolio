import type { Project } from '../types/Project'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="ex-card" style={{ padding: '1.5em', borderRadius: '.725em', flexDirection: 'column' }}>
      {project.link
        ? <a href={project.link} target="_blank" rel="noreferrer">
            <h3 className='project-title'>{project.name} 🔗</h3>
          </a>
        : <h3 className='project-title'>{project.name}</h3>
      }
      <p style={{ fontSize: 'unset' }}>{project.desc}</p>
      <div className="ex-skills" style={{ gap: '.375em', fontSize: 'smaller' }}>
        {project.tech.map((skill) => (
          <div className="skill" key={skill}>{skill}</div>
        ))}
      </div>
    </div>
  )
}

export default ProjectCard
