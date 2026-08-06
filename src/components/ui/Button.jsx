export default function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
}) {
  const base =
  "inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:scale-105 active:scale-95";

  const styles = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl",

    secondary:
      "border border-slate-300 bg-white hover:bg-slate-100",

    outline:
      "border border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}