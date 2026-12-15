import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const variants = {
  primary:
    "bg-brand-red text-white hover:bg-brand-red-dark shadow-lg shadow-brand-red/25",
  secondary:
    "bg-brand-blue text-white hover:bg-brand-blue-dark shadow-lg shadow-brand-blue/25",
  outline:
    "bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-navy",
  outlineDark:
    "bg-transparent border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white",
  ghost: "bg-white text-brand-navy hover:bg-brand-light",
};

export default function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  icon = true,
  className = "",
  ...rest
}) {
  const base = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={base} target="_blank" rel="noreferrer" {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base} {...rest}>
      {content}
    </button>
  );
}
