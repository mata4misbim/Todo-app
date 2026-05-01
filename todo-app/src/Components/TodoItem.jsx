function TodoItem({ todo, index, toggleTodo, deleteTodo }) {
  return (
    <div
      onClick={() => toggleTodo(index)}
      className="flex items-center justify-between rounded-3xl bg-slate-800 px-5 py-4 text-left transition hover:-translate-y-0.5 hover:bg-slate-700 active:scale-[0.99] cursor-pointer"
    >
      <span
        className={`${todo.done ? "line-through text-slate-500" : "text-slate-100"}`}
      >
        {todo.text}
      </span>

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteTodo(index);
        }}
        className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
      >
        ลบ
      </button>
    </div>
  );
}

export default TodoItem;
