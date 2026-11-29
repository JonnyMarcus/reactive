function TaskProgress({ completedCount, totalCount }) {
  if (totalCount === 0) return null;

  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-200">
        <span>
          {completedCount} de {totalCount}{" "}
          {totalCount === 1 ? "concluída" : "concluídas"}
        </span>
        <span className="text-indigo-300">{progress}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900/50">
        <div
          className="h-full rounded-full bg-linear-to-r from-indigo-400 to-emerald-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default TaskProgress;
