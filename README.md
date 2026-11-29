# Reactive — Gerenciador de Tarefas

Aplicação front-end para gerenciamento de tarefas desenvolvida com **React**, **Vite**, **Tailwind CSS v4** e **React Router DOM**. Permite criar, concluir, filtrar, visualizar detalhes e excluir tarefas com persistência local no navegador e carregamento inicial a partir de um arquivo JSON.

---

## Funcionalidades

- **Carga inicial via JSON**: carrega tarefas de exemplo a partir de `public/tasks.json` quando não há dados salvos no navegador.
- **Persistência no `localStorage`**: todas as alterações (criação, conclusão e exclusão) são salvas automaticamente no navegador.
- **Barra de progresso**: exibe a quantidade e o percentual de tarefas concluídas em tempo real.
- **Filtros por status**: alterna rapidamente entre **Todas**, **Pendentes** e **Concluídas**.
- **Criação com validação inline**: formulário para adicionar título e descrição com feedback visual caso algum campo esteja vazio.
- **Página de detalhes (`/task`)**: exibe título, descrição completa e badge de status (**Concluída** ou **Pendente**).
- **Restauração de exemplos**: quando todas as tarefas são removidas, permite recarregar a lista inicial de `public/tasks.json`.

---

## Telas (Screenshots)

### Tela Inicial

<!-- Substitua o caminho abaixo pelo print da tela principal -->

![Tela principal do Gerenciador de Tarefas](docs/screenshots/tela_principal.png)

### Detalhes da Tarefa

<!-- Substitua o caminho abaixo pelo print da página /task -->

![Página de detalhes da tarefa](docs/screenshots/tela_detalhes.png)

---

## Tecnologias Utilizadas

- [React 18](https://react.dev/)
- [Vite 5](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [React Router DOM v6](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/)
- [UUID](https://github.com/uuidjs/uuid)
- [ESLint 9](https://eslint.org/)

---

## Estrutura do Projeto

```text
reactive/
├── public/
│   └── tasks.json                  # Lista inicial de tarefas
├── src/
│   ├── components/
│   │   ├── AddTasks.jsx            # Formulário de criação de tarefas
│   │   ├── Button.jsx              # Botão reutilizável com variantes
│   │   ├── Card.jsx                # Container reutilizável
│   │   ├── Input.jsx               # Campo de texto estilizado
│   │   ├── PageContainer.jsx       # Layout padrão das páginas
│   │   ├── TaskFilters.jsx         # Filtros (Todas, Pendentes, Concluídas)
│   │   ├── TaskItem.jsx            # Card individual de uma tarefa
│   │   ├── TaskProgress.jsx        # Barra de progresso de conclusão
│   │   └── Tasks.jsx               # Listagem, estado de carregamento e vazio
│   ├── hooks/
│   │   └── useTasks.js             # Estado das tarefas, localStorage e fetch
│   ├── pages/
│   │   └── TaskPage.jsx            # Página de detalhes da tarefa (/task)
│   ├── App.jsx                     # Página principal (/)
│   ├── index.css                   # Importação do Tailwind CSS e estilos base
│   └── main.jsx                    # Configuração das rotas e montagem do React
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior recomendado)
- `npm`

### Passo a passo

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse a URL exibida no terminal (geralmente `http://localhost:5173`).

### Scripts disponíveis

| Comando           | Descrição                                     |
| :---------------- | :-------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento com Vite |
| `npm run build`   | Gera o bundle de produção na pasta `dist/`    |
| `npm run preview` | Visualiza localmente o build de produção      |
| `npm run lint`    | Executa o ESLint em todo o projeto            |
