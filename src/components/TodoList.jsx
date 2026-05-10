import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../features/todo/todoSlice";

const TodoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleUpdate = () => {
    dispatch(
      updateTodo({
        id: editId,
        text: editText,
      }),
    );

    setEditId(null);
    setEditText("");
  };

  return (
    <div className="flex-1 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-[var(--shadow)]">
      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-[var(--text-h)]">Todo List</h2>

          <p className="mt-1 text-sm text-[var(--text)]">
            Manage your daily workflow.
          </p>
        </div>

        <span
          className="
            rounded-2xl border border-[var(--accent-border)]
            bg-[var(--accent-bg)] px-4 py-2
            text-sm font-medium text-[var(--accent)]
          "
        >
          {todos.length} Notes
        </span>
      </div>

      {/* Todo Items */}
      <div className="flex flex-col gap-4">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="
              flex items-center justify-between
              rounded-2xl border border-[var(--border)]
              bg-[var(--code-bg)] p-5
              transition-all duration-300
              hover:border-[var(--accent)]
            "
          >
            {/* Content */}
            <div className="flex-1">
              {editId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="
                    w-full rounded-xl border
                    border-[var(--accent-border)]
                    bg-[var(--bg)]
                    px-4 py-2 outline-none
                    text-[var(--text-h)]
                  "
                />
              ) : (
                <>
                  <p className="text-sm text-[var(--text-h)]">{todo.text}</p>

                  <span className="mt-2 inline-block text-xs text-[var(--accent)]">
                    Today • 10:30 AM
                  </span>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="ml-4 flex items-center gap-2">
              {editId === todo.id ? (
                <button
                  onClick={handleUpdate}
                  className="
                    rounded-xl bg-green-500/10
                    px-4 py-2 text-sm text-green-500
                  "
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                  className="
                    rounded-xl border border-[var(--border)]
                    px-4 py-2 text-sm
                    text-[var(--text-h)]
                    hover:border-[var(--accent)]
                  "
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="
                  rounded-xl bg-red-500/10
                  px-4 py-2 text-sm text-red-500
                  hover:bg-red-500/20
                "
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
