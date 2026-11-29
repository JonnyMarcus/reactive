import { useState } from "react";
import { ListTodo } from "lucide-react";
import AddTasks from "./components/AddTasks";
import PageContainer from "./components/PageContainer";
import TaskFilters from "./components/TaskFilters";
import TaskProgress from "./components/TaskProgress";
import Tasks from "./components/Tasks";
import { useTasks } from "./hooks/useTasks";

function App() {
  const {
    tasks,
    isLoading,
    error,
    toggleTask,
    deleteTask,
    addTask,
    restoreDefaultTasks,
  } = useTasks();
  const [filter, setFilter] = useState("all");

  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.isCompleted;
    if (filter === "completed") return task.isCompleted;
    return true;
  });

  return (
    <PageContainer className="space-y-5">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-950/30">
            <ListTodo className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Gerenciador de Tarefas
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Organize seu dia com clareza
            </p>
          </div>
        </div>

        <TaskProgress
          completedCount={completedCount}
          totalCount={tasks.length}
        />
      </header>

      <AddTasks AddTaskSubmit={addTask} />

      {tasks.length > 0 && (
        <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
      )}

      {error && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/15 p-3 text-center text-sm text-rose-200">
          {error}
        </div>
      )}

      <Tasks
        tasks={filteredTasks}
        totalCount={tasks.length}
        isLoading={isLoading}
        onTasksClick={toggleTask}
        onDeleteTaskClick={deleteTask}
        onRestoreDefaults={restoreDefaultTasks}
      />
    </PageContainer>
  );
}

export default App;
