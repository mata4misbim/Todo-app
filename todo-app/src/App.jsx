import { useState } from "react";
import TodoItem from "./Components/TodoItem";

function App() {
  const [todos, setTodos] = useState([{ text: "กินข้าว", done: false }]);
  const [text, setText] = useState("");
  const wip = todos.filter((e) => e.done === false);
  const count = wip.length;

  function addTodos() {
    if (!text.trim()) return;

    setTodos([...todos, { text, done: false }]);
    setText("");
  }

  function toggleTodo(index) {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-md rounded-3xl bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/50 ring-1 ring-slate-700">
        <h1 className="mb-6 text-center text-4xl font-semibold text-emerald-300 sm:text-5xl">
          Todo App
        </h1>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="เพิ่มงาน..."
            className="w-full flex-1 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/30"
          />
          <button
            onClick={addTodos}
            className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 active:scale-95"
          >
            เพิ่ม
          </button>
        </div>

        <div className="space-y-3">
          {todos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}
              index={index}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-200 shadow-lg shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            งานยังไม่เสร็จ
          </p>
          <p className="mt-2 text-2xl font-semibold text-emerald-300">
            เหลือ {count} งาน
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
