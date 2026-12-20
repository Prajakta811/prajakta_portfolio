import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card"
      style={{ "--accent-bg": project.accent } as CSSProperties}
    >
      <div className="project-card-image">
        <Image
          src={project.cover}
          alt={`${project.title} screenshot`}
          width={1800}
          height={1030}
          sizes="(max-width: 800px) 100vw, 50vw"
        />
      </div>

      <div className="project-card-body">
        <p className="label">{project.type}</p>
        <h3>
          {project.title}
        </h3>
        <p className="project-role">{project.role}</p>
        <p>{project.summary}</p>
        <ul className="tags">
          {project.stack.slice(0, 6).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <span className="project-more">
          View project <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
