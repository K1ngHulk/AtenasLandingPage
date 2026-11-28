export default function PillLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-[30px] bg-salmon px-7 py-[13px] text-[11px] tracking-[2px] text-white uppercase transition-colors duration-200 hover:bg-coral ${className}`}
    >
      {children}
    </a>
  );
}

