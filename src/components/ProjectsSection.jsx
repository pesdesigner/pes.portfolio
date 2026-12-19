import './ProjectsSection.css'
import { formatProjectTitle } from '../util/formatProjectTitle'
import ProjectLink from './ProjectLink'

function ProjectsSection({ projects }) {
  return (
    <section className="section" id="projetos">
      <div className="section-title-row">
        <h2>Projetos</h2>
        <p>Repositórios selecionados com foco em evolução full stack.</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{formatProjectTitle(project.title)}</h3>
            <p>{project.description}</p>
            <div className="stack-tags" aria-label="Tecnologias do projeto">
              {project.stack.split(',').map((tech) => (
                <span className="stack-tag" key={`${project.title}-${tech.trim()}`}>
                  {tech.trim()}
                </span>
              ))}
            </div>
            {typeof project.site === 'string' && project.site.trim() && (
              <ProjectLink
                href={project.site}
                label="Site"
                type="website"
              />
            )}
            <ProjectLink
              href={project.link}
              label="Repositório"
              type="repository"
            />
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection