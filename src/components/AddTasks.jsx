import { useState } from "react";
import { AlertCircle, Plus } from "lucide-react";
import Button from "./Button";
import Card from "./Card";
import Input from "./Input";

function AddTasks({ AddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFormError("Preencha o título e a descrição da tarefa.");
      return;
    }
    AddTaskSubmit(title, description);
    setTitle("");
    setDescription("");
    setFormError("");
  }

  return (
    <Card as="form" onSubmit={handleSubmit} className="space-y-3 p-5">
      <div className="space-y-2.5">
        <Input
          type="text"
          placeholder="Título da tarefa"
          aria-label="Título da tarefa"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (formError) setFormError("");
          }}
        />
        <Input
          type="text"
          placeholder="Descrição da tarefa"
          aria-label="Descrição da tarefa"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            if (formError) setFormError("");
          }}
        />
      </div>

      {formError && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </p>
      )}

      <Button type="submit" variant="primary">
        <Plus className="h-4 w-4" />
        <span>Adicionar Tarefa</span>
      </Button>
    </Card>
  );
}

export default AddTasks;
