import type { Todo } from "@/types";

export const getTodos = async () => {
  const res = await fetch("http://localhost:4000/todos");
  return await res.json();
};

export const createTodo = async (title: Todo["title"]) => {
  await fetch("http://localhost:4000/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title.trim(), done: false }),
  });
};

export const deleteTodo = async (todo: Todo) => {
  await fetch(`http://localhost:4000/todos/${todo.id}`, {
    method: "DELETE",
  });
};

export const doneTodo = async (todo: Todo) => {
  await fetch(`http://localhost:4000/todos/${todo.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !todo.done }),
  });
};
