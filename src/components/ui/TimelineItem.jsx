export default function TimelineItem({ color, title, period, periodDt, text }) {
  return (
    <article className={`timeline-item timeline-item-${color}`}>
      <div className="timeline-header">
        <h3 className="timeline-title">{title}</h3>
        <span className={`badge badge-${color}`}>
          <time dateTime={periodDt}>{period}</time>
        </span>
      </div>
      <p className="timeline-text">{text}</p>
    </article>
  );
}
