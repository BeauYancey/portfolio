import type { Project } from '../types/Project'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-card">
      {project.link
        ? <a href={project.link} target="_blank" rel="noreferrer">
            <h3 className='project-title'>{project.name} 🔗</h3>
          </a>
        : <h3 className='project-title'>{project.name}</h3>
      }
      <p className="project-description">{project.desc}</p>
      <div className="project-tech">
        {project.tech.map((skill) => (
          <div className="skill" key={skill}>{skill}</div>
        ))}
      </div>
    </div>
  )
}

export default ProjectCard
