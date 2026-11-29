function Card({ as = "div", className = "", children, ...props }) {
  const Component = as;
  return (
    <Component
      {...props}
      className={`rounded-2xl border border-white/10 bg-white/95 shadow-xl shadow-slate-950/20 backdrop-blur-md ${className}`}
    >
      {children}
    </Component>
  );
}

export default Card;
