function PageContainer({ className = "", children }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex justify-center px-4 py-8 sm:py-12">
      <div className={`w-full max-w-[540px] ${className}`}>{children}</div>
    </div>
  );
}

export default PageContainer;
