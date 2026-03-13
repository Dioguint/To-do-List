# ✅ To-Do App — React

Aplicação de lista de tarefas desenvolvida em React como projeto de estudo, praticando os principais conceitos da biblioteca: componentes, hooks, gerenciamento de estado e persistência com localStorage.

---

## Funcionalidades

- Adicionar tarefa com Enter ou botão
- Marcar tarefa como concluída
- Editar tarefa existente
- Remover tarefa individual
- Limpar todas as concluídas de uma vez
- Filtros: Todas / Pendentes / Concluídas
- Contador de tarefas pendentes e concluídas
- Dados salvos no localStorage (persiste ao fechar o navegador)

---

## Tecnologias

- React 18
- React Hooks (useState, useEffect)
- CSS3 (sem bibliotecas externas)
- localStorage

---

## Como rodar

```bash
git clone https://github.com/Dioguint/todo-react.git
cd todo-react
npm install
npm start
```

Abre automaticamente em `http://localhost:3000`

---

## Conceitos praticados

- `useState` para gerenciar a lista e os filtros
- `useEffect` para sincronizar com localStorage
- Renderização condicional
- Manipulação de listas com `.map()`, `.filter()`
- Eventos de teclado (`onKeyDown`)
- Props e componentes funcionais
