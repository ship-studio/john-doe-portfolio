import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-inverted";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center px-8 py-4 rounded-full font-[family-name:var(--font-display)] font-semibold text-base tracking-wide transition-all duration-300 overflow-hidden group";

  const variants = {
    primary:
      "bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 hover:shadow-lg hover:shadow-[var(--accent)]/25",
    secondary:
      "bg-[var(--foreground)] text-[var(--background)] hover:opacity-90",
    outline:
      "border-2 border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]",
    "outline-inverted":
      "border-2 border-[var(--background)] text-[var(--background)] hover:bg-[var(--background)] hover:text-[var(--foreground)]",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
