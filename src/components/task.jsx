import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTasksClick, onDeleteTaskClick }) {
  const navigate = useNavigate();
  function onSeeDetailsClick(tasks) {
    const query = new URLSearchParams();

    query.set("title", tasks.title);
    query.set("description", tasks.description);

    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {tasks.map((tasks) => (
        <li className="flex gap-2" key={tasks.id}>
          <button
            onClick={() => onTasksClick(tasks.id)}
            className={`w-full text-left bg-slate-400 text-white p-2 rounded-md   hover:bg-slate-600 hover:scale-105 transition-all duration-200 cursor-pointer${
              tasks.isCompleted ? "line-through opacity-50" : ""
            }`}
          >
            {tasks.title}
          </button>
          <Button onClick={() => onSeeDetailsClick(tasks)}>
            <ChevronRightIcon />
          </Button>
          <Button onClick={() => onDeleteTaskClick(tasks.id)}>
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
