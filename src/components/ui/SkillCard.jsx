// Reusable skill card  — used both on Home and About pages
import AiIcon from '../icons/AiIcon';

export default function SkillCard({ skill }) {
  const { color, iconSvg, iconClass, iconEmoji, title, description } = skill;

  return (
    <li className={`skill-card skill-card-${color}`}>
      <strong className="skill-card-title">
        {iconSvg   && <AiIcon />}
        {iconClass && <i className={iconClass} aria-hidden="true" />}
        {iconEmoji && <span aria-hidden="true">{iconEmoji}</span>}
        <span>{title}</span>
      </strong>
      <p className="skill-card-desc">{description}</p>
    </li>
  );
}
