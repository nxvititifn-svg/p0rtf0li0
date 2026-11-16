export default function ContactCard({ color, label, value, href, isCompact }) {
  if (isCompact) {
    return (
      <p className={`contact-card contact-card-${color}`}>
        <strong className="contact-card-label">{label}</strong>
        {href ? (
          <a href={href} className="contact-card-value">{value}</a>
        ) : (
          <span className="contact-card-value">{value}</span>
        )}
      </p>
    );
  }

  return (
    <p className={`contact-card contact-card-${color} bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1`}>
      <strong className="contact-card-label text-xs uppercase tracking-wider text-slate-500 font-bold">{label}</strong>
      {href ? (
        <a href={href} className={`contact-card-value font-semibold text-slate-900 hover:text-${color}-600`}>{value}</a>
      ) : (
        <span className="contact-card-value font-semibold text-slate-900">{value}</span>
      )}
    </p>
  );
}
