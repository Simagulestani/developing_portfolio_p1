import ProjectCard from './ProjectCard'
import '../styles/Projects.css'

function Projects({ projects }) {
  return (
    <section className='projects'>

      <h2>Projects</h2>

      <div className='project-container'>

        {
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))
        }

      </div>

    </section>
  )
}

export default Projects;