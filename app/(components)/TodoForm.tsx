import React, { ChangeEvent, FormEvent } from "react";

const TodoForm = ({
  onSubmit,
  title,
  onChange,
}: {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  title: string;
  onChange: (e: ChangeEvent<HTMLInputElement, Element>) => void;
}) => {
  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        type="text"
        value={title}
        onChange={onChange}
        className="border p-2 m-2"
      />
      <button type="submit" className="border p-2 m-2">
        추가
      </button>
    </form>
  );
};

export default TodoForm;
