import { useEffect, useState } from "react";
import Tasks from "./components/task";
import AddTasks from "./components/AddTasks";
import { v4 } from "uuid";
function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const fecthTasks = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
        {
          method: "GET",
        },
      );
      const data = await response.json();

      setTasks(data);
    };
    fecthTasks();
  }, []);
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }

      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId) {
    const newTask = tasks.filter((task) => task.id !== taskId);

    setTasks(newTask);
  }

  function AddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }
  return (
    <div className="w-screen  h-screen  bg-slate-500 flex justify-center p-6 ">
      <div className="w-125 space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold  text-center">
          Gerenciador de Tarefas
        </h1>
        <AddTasks AddTaskSubmit={AddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTasksClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}
export default App;
