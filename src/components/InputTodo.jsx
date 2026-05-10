import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

const InputTodo = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const addTodoHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="flex-1">
      <div className="flex-1 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[var(--shadow)]">
        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-[var(--text-h)]">Add Todo</h2>
          <p className="mt-1 text-sm text-[var(--text)]">
            Organize your daily tasks smoothly.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={addTodoHandler} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--text)]">
              Add
            </label>

            <input
              type="text"
              className="
              resize-none rounded-2xl border border-[var(--border)]
              bg-[var(--code-bg)] px-5 py-4
              text-[var(--text-h)] outline-none
              transition-all duration-300
              placeholder:text-[var(--text)]
              focus:border-[var(--accent)]
              focus:ring-4 focus:ring-[var(--accent-bg)]"
              placeholder="Enter a Note"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="
          rounded-2xl bg-[var(--accent)]
          px-6 py-3 text-sm font-semibold text-white
          transition-all duration-300
          hover:scale-[1.02]
          active:scale-95
        "
            >
              Add Todo
            </button>

            <button
              type="button"
              className="
          rounded-2xl border border-[var(--border)]
          bg-[var(--social-bg)]
          px-6 py-3 text-sm font-medium
          text-[var(--text-h)]
          transition-all duration-300
          hover:border-[var(--accent)]
        "
              onClick={() => setInput("")}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputTodo;
