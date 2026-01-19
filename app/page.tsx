"use client";

import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
  dueDate?: string;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [dueDateValue, setDueDateValue] = useState("");

  const addTodo = () => {
    if (inputValue.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      dueDate: dueDateValue || undefined,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
    setDueDateValue("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const getDueDateStatus = (dueDate?: string) => {
    if (!dueDate) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);

    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "overdue"; // 期限切れ
    if (diffDays === 0) return "today"; // 今日が期限
    if (diffDays <= 3) return "soon"; // 3日以内
    return "normal"; // 通常
  };

  const formatDueDate = (dueDate?: string) => {
    if (!dueDate) return "";
    const date = new Date(dueDate);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          ToDoリスト
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="新しいタスクを入力..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="flex gap-2">
              <input
                type="date"
                value={dueDateValue}
                onChange={(e) => setDueDateValue(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={addTodo}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                追加
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              タスクがありません。上のフォームから追加してください。
            </p>
          ) : (
            todos.map((todo) => {
              const dueDateStatus = getDueDateStatus(todo.dueDate);
              return (
                <div
                  key={todo.id}
                  className={`bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow ${
                    dueDateStatus === "overdue" && !todo.completed
                      ? "border-l-4 border-red-500"
                      : dueDateStatus === "today" && !todo.completed
                      ? "border-l-4 border-orange-500"
                      : dueDateStatus === "soon" && !todo.completed
                      ? "border-l-4 border-yellow-500"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    />
                    <div className="flex-1">
                      <span
                        className={`${
                          todo.completed
                            ? "line-through text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        {todo.text}
                      </span>
                      {todo.dueDate && (
                        <div
                          className={`text-sm mt-1 ${
                            todo.completed
                              ? "text-gray-400"
                              : dueDateStatus === "overdue"
                              ? "text-red-600 font-semibold"
                              : dueDateStatus === "today"
                              ? "text-orange-600 font-semibold"
                              : dueDateStatus === "soon"
                              ? "text-yellow-600 font-semibold"
                              : "text-gray-500"
                          }`}
                        >
                          期限: {formatDueDate(todo.dueDate)}
                          {dueDateStatus === "overdue" && !todo.completed && " (期限切れ)"}
                          {dueDateStatus === "today" && !todo.completed && " (今日)"}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm font-medium"
                    >
                      削除
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {todos.length > 0 && (
          <div className="mt-6 text-center text-gray-600">
            <p>
              合計: {todos.length}件 | 完了: {todos.filter((t) => t.completed).length}件
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
