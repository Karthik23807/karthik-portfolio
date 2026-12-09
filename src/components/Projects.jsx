import { projects } from '../data'
import ProjectShowcase from './ProjectShowcase'

export default function Projects() {
  if (!projects.length) return null

  return <ProjectShowcase projects={projects} />
}
