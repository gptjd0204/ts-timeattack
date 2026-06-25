import React from "react";
import type { Todo } from "@/types";

const TodoList = ({
  todos,
  handleDone,
  handleDelete,
}: {
  todos: Todo[];
  handleDone: (todo: Todo) => void;
  handleDelete: (todo: Todo) => void;
}) => {
  return (
    <ul className="flex flex-col w-full max-w-[400px]">
      {todos?.map((todo) => {
        return (
          <li
            key={todo.id}
            className="flex justify-between items-center border m-4 p-2 rounded-xl"
          >
            <div>
              <p className="text-[18px] font-semibold">{todo.title}</p>
            </div>
            <div className="flex gap-1 items-center">
              <button
                type="button"
                className={`border m-1 px-2 py-1 rounded-lg cursor-pointer ${todo.done ? "bg-blue-300" : "bg-green-300"}`}
                onClick={() => {
                  handleDone(todo);
                }}
              >
                {todo.done ? "완료" : "진행중"}
              </button>
              <button
                type="button"
                className="border m-1 px-2 py-1 rounded-lg cursor-pointer bg-red-300"
                onClick={() => {
                  handleDelete(todo);
                }}
              >
                삭제
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default TodoList;
