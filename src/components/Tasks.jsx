import { RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import Card from "./Card";
import TaskItem from "./TaskItem";

function Tasks({
  tasks,
  totalCount,
  isLoading,
  onTasksClick,
  onDeleteTaskClick,
  onRestoreDefaults,
}) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description ?? "");
    query.set("isCompleted", String(Boolean(task.isCompleted)));
    navigate(`/task?${query.toString()}`);
  }

  if (isLoading) {
    return (
      <Card className="p-8 text-center text-sm text-slate-500">
        Carregando tarefas...
      </Card>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card className="p-8 text-center space-y-3">
        <p className="text-sm font-medium text-slate-500">
          {totalCount === 0
            ? "Nenhuma tarefa cadastrada ainda."
            : "Nenhuma tarefa encontrada neste filtro."}
        </p>
        {totalCount === 0 && onRestoreDefaults && (
          <Button variant="secondary" onClick={onRestoreDefaults}>
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Carregar tarefas de exemplo</span>
          </Button>
        )}
      </Card>
    );
  }

  return (
    <Card as="ul" className="space-y-2.5 p-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onTasksClick}
          onSeeDetails={onSeeDetailsClick}
          onDelete={onDeleteTaskClick}
        />
      ))}
    </Card>
  );
}

export default Tasks;
