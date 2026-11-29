import { CheckCircle2, ChevronRight, Circle, Trash2 } from "lucide-react";
import Button from "./Button";

function TaskItem({ task, onToggle, onSeeDetails, onDelete }) {
  return (
    <li
      className={`group flex items-center gap-2 rounded-xl border p-2 transition-all duration-200 ${
        task.isCompleted
          ? "border-slate-100 bg-slate-50/70"
          : "border-slate-200/80 bg-white hover:border-indigo-200 hover:shadow-sm"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        className="flex min-w-0 flex-1 items-start gap-3 rounded-lg p-1.5 text-left transition-colors cursor-pointer"
      >
        {task.isCompleted ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500 transition-transform group-hover:scale-105" />
        ) : (
          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300 transition-colors group-hover:text-indigo-400" />
        )}
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold transition-colors ${
              task.isCompleted
                ? "line-through text-slate-400"
                : "text-slate-800"
            }`}
          >
            {task.title}
          </p>
          {task.description && (
            <p
              className={`mt-0.5 truncate text-xs ${
                task.isCompleted ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {task.description}
            </p>
          )}
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-1.5">
        <Button
          aria-label={`Ver detalhes de ${task.title}`}
          onClick={() => onSeeDetails(task)}
          className="hover:bg-indigo-50 hover:text-indigo-600"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          aria-label={`Excluir ${task.title}`}
          onClick={() => onDelete(task.id)}
          className="hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </li>
  );
}

export default TaskItem;
