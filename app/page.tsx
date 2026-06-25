"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import TodoList from "@/app/(components)/TodoList";
import TodoForm from "@/app/(components)/TodoForm";
import TodoHeader from "./(components)/TodoHeader";
import { useTodos } from "@/hooks/queries";
import { Todo } from "@/types";
import {
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useDoneTodoMutation,
} from "@/hooks/mutations";

const Page = () => {
  const [title, setTitle] = useState("");

  const { data: todos, isLoading, isError } = useTodos();

  const createTodoMutation = useCreateTodoMutation();

  const deleteTodoMutation = useDeleteTodoMutation();

  const doneTodoMutation = useDoneTodoMutation();

  if (isLoading) {
    return <div>로딩중...</div>;
  }

  if (isError) {
    return <div>오류가 발생했습니다.</div>;
  }

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTodoMutation.mutate(title);
    setTitle("");
  };

  const handleDelete = (todo: Todo): void => {
    deleteTodoMutation.mutate(todo);
  };

  const handleDone = (todo: Todo): void => {
    doneTodoMutation.mutate(todo);
  };

  return (
    <div className="w-full">
      <TodoHeader />
      <TodoForm
        onSubmit={handleSubmit}
        title={title}
        onChange={handleTitleChange}
      />
      <TodoList
        handleDone={handleDone}
        handleDelete={handleDelete}
        todos={todos ?? []}
      />
    </div>
  );
};

export default Page;
