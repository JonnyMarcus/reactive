const VARIANTS = {
  icon: "p-2.5 text-slate-500 bg-slate-100 hover:bg-slate-200 hover:text-slate-700 active:scale-95",
  primary:
    "w-full gap-2 bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-500 active:scale-[0.99]",
  secondary:
    "gap-1.5 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700",
  glass:
    "border border-white/15 bg-white/10 p-2.5 text-white backdrop-blur-md hover:bg-white/20 active:scale-95",
  filter:
    "px-3.5 py-1.5 text-xs font-semibold bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white",
  filterActive:
    "px-3.5 py-1.5 text-xs font-semibold bg-white text-slate-900 shadow-md",
};

function Button({
  variant = "icon",
  type = "button",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-150 cursor-pointer ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
