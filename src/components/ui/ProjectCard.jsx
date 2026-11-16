import { Link } from 'react-router-dom';
import Badge from './Badge';

export default function ProjectCard({ project }) {
  const {
    color,
    btnColor,
    title,
    date,
    dateTime,
    category,
    categoryBadge,
    description,
    tech = [],
    link,
    linkLabel,
    linkExternal,
  } = project;

  return (
    <article className={`project-item project-item-${color} bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all`}>
      <h3 className="project-title text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <div className="project-meta-bar flex flex-wrap items-center gap-3 mb-3">
        <span className="badge badge-neutral">
          🗓️ <time dateTime={dateTime}>{date}</time>
        </span>
        <span className={`badge badge-${categoryBadge}`}>
          📁 {category}
        </span>
      </div>
      <p className="project-desc text-slate-700 leading-relaxed mb-4">{description}</p>
      {tech.length > 0 && (
        <div className="project-tech-stack flex flex-wrap items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl mb-4">
          <span className="project-tech-label font-bold text-sm text-slate-900">ტექნოლოგიები:</span>
          {tech.map((t, idx) => (
            <Badge key={idx} variant={t.variant}>{t.label}</Badge>
          ))}
        </div>
      )}
      <div className="project-actions flex items-center gap-3">
        {linkExternal ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-${btnColor || color} inline-flex items-center gap-2 font-semibold`}
          >
            {linkLabel || 'კოდი GitHub-ზე →'}
          </a>
        ) : (
          <Link
            to={link}
            className={`btn btn-${btnColor || color} inline-flex items-center gap-2 font-semibold`}
          >
            {linkLabel || 'მთავარ გვერდზე დაბრუნება →'}
          </Link>
        )}
      </div>
    </article>
  );
}
