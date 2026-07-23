import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={project.href} className="card">
      <div className="card__img-wrap">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="card__meta">
        <span className="card__title">{project.title}</span>
        <span className="card__cat">{project.category}</span>
      </div>
    </Link>
  );
}
