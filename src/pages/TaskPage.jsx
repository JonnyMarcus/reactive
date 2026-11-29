import { CheckCircle2, ChevronLeft, Clock } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import PageContainer from "../components/PageContainer";

function TaskPage() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title") || "Tarefa sem título";
  const description = searchParams.get("description") || "Sem descrição.";
  const isCompleted = searchParams.get("isCompleted") === "true";
  const navigate = useNavigate();

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  return (
    <PageContainer className="space-y-6">
      <div className="relative flex items-center justify-center">
        <Button
          variant="glass"
          aria-label="Voltar"
          onClick={handleBack}
          className="absolute left-0"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-center">
          Detalhes da Tarefa
        </h1>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800 leading-snug">
            {title}
          </h2>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              isCompleted
                ? "bg-emerald-100 text-emerald-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Concluída
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5" />
                Pendente
              </>
            )}
          </span>
        </div>

        <div className="h-px bg-slate-200/80" />

        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Descrição
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        </div>
      </Card>
    </PageContainer>
  );
}

export default TaskPage;
