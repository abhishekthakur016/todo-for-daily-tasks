import React, { useState, useEffect } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  // Load todos from localStorage on mount
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    if (storedTodos) setTodos(storedTodos);
  }, []);

  const addTodo = () => {
    if (input.trim() === "") return;

    const updatedTodos = [...todos, input];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setInput("");
  };

  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 px-6 py-4">
          <h1 className="text-2xl font-bold text-white text-center">
            📝 Todo App
          </h1>
        </div>

        {/* Input Section */}
        <div className="p-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
            />
            <button
              onClick={addTodo}
              className="px-5 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Todo List */}
        <div className="px-6 pb-6">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-6">
              ✨ No tasks yet. Add one above!
            </p>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3 shadow-sm border border-gray-200 hover:shadow-md transition"
                >
                  <span className="text-gray-800 break-all pr-2">{todo}</span>
                  <button
                    onClick={() => deleteTodo(index)}
                    className="text-red-500 hover:text-red-700 focus:outline-none transition"
                    aria-label="Delete todo"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Optional Footer */}
        <div className="bg-gray-50 px-6 py-3 text-center text-xs text-gray-500 border-t">
          {todos.length} {todos.length === 1 ? "task" : "tasks"} total
        </div>
      </div>
    </div>
  );
};

export default App;