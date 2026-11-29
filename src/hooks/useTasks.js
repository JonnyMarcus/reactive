import { useCallback, useEffect, useState } from "react";
import { v4 } from "uuid";

const STORAGE_KEY = "tasks";

function readStoredTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    // Descarta dados antigos vindos do JSONPlaceholder sem o esquema do app
    if (parsed.some((task) => "userId" in task)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function useTasks() {
  const [hasInitialCache] = useState(() => readStoredTasks() !== null);
  const [tasks, setTasks] = useState(() => readStoredTasks() ?? []);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadDefaultTasks = useCallback(async (signal) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/tasks.json", { signal });
      if (!response.ok) {
        throw new Error(`Erro ao carregar tarefas (${response.status})`);
      }
      const data = await response.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Não foi possível carregar a lista de tarefas.");
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (hasInitialCache) return;

    const controller = new AbortController();
    loadDefaultTasks(controller.signal);
    return () => controller.abort();
  }, [hasInitialCache, loadDefaultTasks]);

  function toggleTask(taskId) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  }

  function deleteTask(taskId) {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }

  function addTask(title, description) {
    const newTask = {
      id: v4(),
      title: title.trim(),
      description: description.trim(),
      isCompleted: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }

  return {
    tasks,
    isLoading,
    error,
    toggleTask,
    deleteTask,
    addTask,
    restoreDefaultTasks: () => loadDefaultTasks(),
  };
}
