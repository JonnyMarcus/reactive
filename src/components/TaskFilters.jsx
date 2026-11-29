import Button from "./Button";

const FILTERS = [
  { id: "all", label: "Todas" },
  { id: "pending", label: "Pendentes" },
  { id: "completed", label: "Concluídas" },
];

function TaskFilters({ currentFilter, onFilterChange }) {
  return (
    <div className="flex items-center gap-2">
      {FILTERS.map((item) => (
        <Button
          key={item.id}
          variant={currentFilter === item.id ? "filterActive" : "filter"}
          onClick={() => onFilterChange(item.id)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
}

export default TaskFilters;
