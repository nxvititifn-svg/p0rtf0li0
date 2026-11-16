// Badge reusable component
// variant: 'blue' | 'yellow' | 'green' | 'purple' | 'neutral'
export default function Badge({ children, variant = 'blue', className = '' }) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {children}
    </span>
  );
}
